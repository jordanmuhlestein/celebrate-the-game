import "server-only";

import { createHash, randomUUID } from "node:crypto";
import type { NextRequest } from "next/server";
import { contributionDb, IntakeError, visitorDigest } from "@/lib/contributions/intake";
import {
  PHOTO_EMAIL_COOKIE, digestPhotoToken, validPhotoEmailSecret,
  requirePhotoEmailConfig, requireVerifiedPhotoEmailSession,
} from "@/lib/contributions/photo-email-verification";
import { inspectPhotoBytes } from "@/lib/contributions/photo-file-validation";
import { PHOTO_PERMISSION_COPY, validatePhotoConsent } from "@/lib/contributions/photo-permissions";
import { preparePrivatePhotoIntent } from "@/lib/contributions/photo-upload-intent";
import { CTG_PHOTO_BUCKET, CTG_PHOTO_MAX_BYTES } from "@/lib/contributions/photo-safety";

/**
 * Private direct-to-storage pilot. Inert until ALL independent production
 * safety, abuse, legal-response and operational worker gates are signed off.
 * This module never gives the visitor a service-role key or private read URL.
 *
 * Signed Supabase upload tokens are valid for two hours. They cannot be
 * revoked by a later emergency pause; the pause stops NEW authorizations,
 * and the trusted finalizer must also honor the pause.
 */
export function requirePhotoUploadReleaseGate(env:NodeJS.ProcessEnv=process.env) {
  const requirements=[
    "CTG_PHOTO_UPLOADS_ENABLED",
    "CTG_PHOTO_LAUNCH_READY",
    "CTG_PHOTO_PRIVATE_WORKER_VERIFIED",
    "CTG_PHOTO_MALWARE_WORKER_VERIFIED",
    "CTG_PHOTO_CONTENT_SCREENING_VERIFIED",
    "CTG_PHOTO_MANUAL_SAFETY_PROTOCOL_APPROVED",
    "CTG_PHOTO_REPORTING_PROCEDURE_APPROVED",
    "CTG_PHOTO_ABUSE_CONTROLS_VERIFIED",
    "CTG_PHOTO_QUARANTINE_RETENTION_VERIFIED",
  ] as const;
  if (requirements.some(name=>env[name]!=="1")) {
    throw new IntakeError(503,"Photograph submissions are not open yet.");
  }
}

/** E-mail proof is validated with a privileged service-side DB lookup, never
 * based on a browser-provided address or client-side verification claim. */
async function authorizePhotoRequest(req:NextRequest) {
  requirePhotoUploadReleaseGate();
  const {intake}=requirePhotoEmailConfig(req);
  const emailDigest=await requireVerifiedPhotoEmailSession(req);
  const token=req.cookies.get(PHOTO_EMAIL_COOKIE)?.value;
  if(!validPhotoEmailSecret(token))throw new IntakeError(401,"Verify your email first.");
  return {intake,emailDigest,sessionDigest:digestPhotoToken(token),
    visitor:visitorDigest(req,intake.rateSecret)};
}

const fileName=(value:unknown):string=>{
  if(typeof value!=="string")throw new IntakeError(400,"Please name this photograph.");
  const clean=value.replace(/[\u0000-\u001f\u007f/\\]/g,"_").trim().slice(0,200);
  if(clean.length<1)throw new IntakeError(400,"Please name this photograph.");
  return clean;
};
const safeText=(value:unknown,max:number,min:number,label:string):string=>{
  if(typeof value!=="string")throw new IntakeError(400,"Invalid "+label+".");
  const clean=value.trim();
  if(clean.length<min || clean.length>max || /[\u0000-\u001f\u007f]/.test(clean)){
    throw new IntakeError(400,"Invalid "+label+".");
  }
  return clean;
};

export async function prepareSignedPhotoUpload(req:NextRequest,raw:Record<string,unknown>) {
  const authorized=await authorizePhotoRequest(req);
  const extra=Object.keys(raw).filter(key=>![
    "consent","mimeType","sizeBytes","filename","schoolName","caption",
  ].includes(key));
  if(extra.length>0)throw new IntakeError(400,"Unexpected photo upload fields.");
  const mime=safeText(raw.mimeType,20,8,"photo format");
  const bytes=raw.sizeBytes;
  if(!Number.isSafeInteger(bytes))throw new IntakeError(400,"Invalid photo size.");
  const name=fileName(raw.filename);
  const school=safeText(raw.schoolName,160,2,"school");
  const caption=safeText(raw.caption,1000,5,"caption");
  // Only the server supplies the submission path and quota identity.
  const submissionId=randomUUID();
  let intent: ReturnType<typeof preparePrivatePhotoIntent>;
  try {
    intent=preparePrivatePhotoIntent({
      submissionId,declaredMime:mime,reportedSize:bytes as number,
      permission:raw.consent,
    });
  } catch {
    throw new IntakeError(400,"Choose a supported photograph and complete its individual permission.");
  }
  const db=contributionDb(authorized.intake);
  const {data:reservation,error:reserveError}=await db.rpc("ctg_photo_reserve_upload",{
    p_photo_id:intent.photoId,
    p_submission_id:intent.submissionId,
    p_session_digest:authorized.sessionDigest,
    p_visitor_digest:authorized.visitor,
    p_mime:intent.declaredMime,
    p_bytes:intent.reportedSize,
    p_filename:name,
    p_school:school,
    p_caption:caption,
    p_consent:intent.permission,
  });
  if(reserveError)throw new IntakeError(503,"A private photo reservation could not be created.");
  if(!reservation || reservation.allowed!==true ||
      reservation.photoId!==intent.photoId ||
      reservation.privateObjectPath!==intent.privateObjectPath) {
    const reason=reservation?.reason;
    if(reason==="weekly_limit")throw new IntakeError(429,"The three-photo weekly limit has been reached.");
    if(reason==="rate_limit")throw new IntakeError(429,"Too many recent requests. Please try later.");
    if(reason==="paused")throw new IntakeError(503,"Photograph contributions are paused.");
    if(reason==="unverified")throw new IntakeError(401,"Please verify your email again.");
    throw new IntakeError(409,"The photograph cannot be accepted right now.");
  }

  try{
    // Recheck founder's pause immediately before issuing a signed token.
    const {data:launch,error:launchError}=await db.from("ctg_photo_launch_settings")
      .select("paused").eq("id",1).single();
    if(launchError || launch?.paused!==false) {
      throw new Error("Photo intake was paused during authorization");
    }
    const {data,error}=await db.storage.from(CTG_PHOTO_BUCKET)
      .createSignedUploadUrl(intent.privateObjectPath,{upsert:false});
    if(error || !data?.token || !data?.signedUrl) {
      throw new Error("Signed private upload authorization not available");
    }
    return {photoId:intent.photoId,signedUrl:data.signedUrl};
    // A signed URL is a short-lived bearer credential: return no other secrets.
  }catch{
    await db.rpc("ctg_photo_abort_upload",{
      p_photo_id:intent.photoId,p_session_digest:authorized.sessionDigest,
    });
    throw new IntakeError(503,"Private photo uploads are temporarily unavailable.");
  }
}

const licenseHash=()=>{
  const text=[
    PHOTO_PERMISSION_COPY.copyright,PHOTO_PERMISSION_COPY.requiredWebsite,
    PHOTO_PERMISSION_COPY.ownership,PHOTO_PERMISSION_COPY.people,
    PHOTO_PERMISSION_COPY.withdrawal,
  ].join("\n\n");
  return createHash("sha256").update(text,"utf8").digest("hex");
};

export async function finalizePrivatePhotoUpload(req:NextRequest,raw:Record<string,unknown>) {
  const auth=await authorizePhotoRequest(req);
  if(Object.keys(raw).length!==1 || typeof raw.photoId!=="string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(raw.photoId)) {
    throw new IntakeError(400,"Invalid photograph reference.");
  }
  const db=contributionDb(auth.intake);
  const {data:settings,error:settingsError}=await db.from("ctg_photo_launch_settings")
    .select("paused").eq("id",1).single();
  if(settingsError || settings?.paused!==false) {
    throw new IntakeError(503,"Photograph contributions are paused.");
  }
  const {data:r,error:readError}=await db.from("ctg_photo_upload_reservations")
    .select("photo_id,submission_id,object_path,declared_mime,declared_bytes,state,expires_at,email_digest,consent,received_sha256")
    .eq("photo_id",raw.photoId).eq("session_digest",auth.sessionDigest).maybeSingle();
  if(readError || !r || r.photo_id!==raw.photoId || r.email_digest!==auth.emailDigest) {
    throw new IntakeError(404,"This photograph is not awaiting completion.");
  }
  const consent=validatePhotoConsent(r.consent);
  if(consent.photoId!==raw.photoId)throw new IntakeError(403,"Photograph permission does not match.");
  const receipt={photoId:r.photo_id,status:"awaiting_scan" as const};
  // A lost response can be retried without a second read or rights record.
  if(r.state==="stored" && /^[a-f0-9]{64}$/.test(r.received_sha256 ?? ""))return receipt;
  if(r.state!=="reserved" || !(Date.parse(r.expires_at)>Date.now())) {
    throw new IntakeError(404,"This photograph is not awaiting completion.");
  }
  const intent=preparePrivatePhotoIntent({
    submissionId:r.submission_id,declaredMime:r.declared_mime,reportedSize:r.declared_bytes,
    permission:consent,photoId:r.photo_id,
  });
  if(r.object_path!==intent.privateObjectPath) {
    throw new IntakeError(409,"The private upload location could not be verified.");
  }
  // Read-back verifies storage bytes, not just a claim from the upload browser.
  // This is untrusted quarantined binary data: do NOT decode, moderate using a
  // general provider, log its bytes or expose to a founder in this route.
  const {data:file,error:fileError}=await db.storage.from(CTG_PHOTO_BUCKET).download(r.object_path);
  if(fileError || !file || file.size<1 || file.size>CTG_PHOTO_MAX_BYTES) {
    throw new IntakeError(409,"The private upload has not completed correctly.");
  }
  const buffer=Buffer.from(await file.arrayBuffer());
  let inspected:ReturnType<typeof inspectPhotoBytes>;
  try{
    inspected=inspectPhotoBytes(buffer,r.declared_mime);
  }catch{
    // The object remains privately quarantined for safe incident handling.
    throw new IntakeError(422,"The uploaded file is not a supported photograph.");
  }
  if(inspected.size!==r.declared_bytes) {
    throw new IntakeError(422,"The photograph's size changed during upload.");
  }
  const {data:done,error:completeError}=await db.rpc("ctg_photo_complete_upload",{
    p_photo_id:r.photo_id,
    p_session_digest:auth.sessionDigest,
    p_original_sha256:inspected.sha256,
    p_actual_mime:inspected.mime,
    p_actual_bytes:inspected.size,
    p_expected_license_hash:licenseHash(),
  });
  if(completeError || done!==true) {
    throw new IntakeError(409,"The private photo receipt could not be finalized.");
  }
  return receipt;
}
