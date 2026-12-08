import "server-only";

import type {NextRequest} from "next/server";
import {
  contributionDb, IntakeError, requireIntakeConfiguration,
  requireSameOrigin,
} from "@/lib/contributions/intake";
import {
  PHOTO_EMAIL_COOKIE, digestPhotoToken, validPhotoEmailSecret,
  requireVerifiedPhotoEmailSession,
} from "@/lib/contributions/photo-email-verification";

const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Verified submitter request to stop CTG's future use of one photograph.
 *
 * Never uses the public photo-upload launch flag. It must continue working
 * after new uploads are paused, even if the photo review queue is disabled.
 * An email address, contributor name or photo UUID ALONE is not proof.
 *
 * Deliberately returns the same response whether a photo is unknown, owned
 * by another verified email, previously withdrawn or rate-limited. This
 * prevents a visitor from enumerating CTG's photo inventory.
 */
export async function withdrawOwnedPhoto(
  req:NextRequest,
  raw:Record<string,unknown>,
):Promise<{acknowledged:true;message:string}>{
  if(process.env.CTG_PHOTO_WITHDRAWALS_ENABLED!=="1") {
    throw new IntakeError(503,"Photograph withdrawals are not configured yet.");
  }
  // Separate from CTG_PHOTO_UPLOADS_ENABLED / CTG_PHOTO_LAUNCH_READY.
  // A withdrawal must be available when the founder pauses intake.
  const intake=requireIntakeConfiguration(process.env,{allowPaused:true});
  requireSameOrigin(req,intake);

  const keys=Object.keys(raw);
  const photoId=raw.photoId;
  const reason=raw.reason??null;
  if(keys.some(key=>key!=="photoId"&&key!=="reason") ||
    typeof photoId!=="string"||!UUID.test(photoId)||
    (reason!==null && (typeof reason!=="string"||
     reason.length>500||/[\u0000-\u001f\u007f]/.test(reason)))) {
    throw new IntakeError(400,"Enter a valid photo receipt ID.");
  }
  const emailDigest=await requireVerifiedPhotoEmailSession(req);
  if(!/^[a-f0-9]{64}$/.test(emailDigest)) {
    throw new IntakeError(401,"Verify your submission email before requesting withdrawal.");
  }
  const token=req.cookies.get(PHOTO_EMAIL_COOKIE)?.value;
  if(!validPhotoEmailSecret(token)){
    throw new IntakeError(401,"Verify your submission email before requesting withdrawal.");
  }

  // Only service-side SQL decides whether the verified email matches the
  // immutable upload reservation. Never accept a client-provided digest.
  const db=contributionDb(intake);
  const {error}=await db.rpc("ctg_photo_verified_withdraw",{
    p_photo_id:photoId,
    p_session_digest:digestPhotoToken(token),
    p_reason:reason,
  });
  if(error){
    // Do not imply completion on a database failure.
    throw new IntakeError(503,"Photo withdrawal requests are temporarily unavailable.");
  }
  return {
    acknowledged:true,
    message:"Your request has been received. If the photo receipt matches this verified submission email, CTG will stop future use and record checks of its own website and social accounts. For a dispute, or if you no longer have this email address, contact cheers@celebratethegame.org.",
  };
}
