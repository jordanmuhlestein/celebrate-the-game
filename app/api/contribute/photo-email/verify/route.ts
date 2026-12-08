import type { NextRequest } from "next/server";
import {failure,noStore,readSmallJson,IntakeError} from "@/lib/contributions/intake";
import {
  PHOTO_EMAIL_COOKIE,consumePhotoEmailVerification,
} from "@/lib/contributions/photo-email-verification";

export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function POST(req:NextRequest) {
  try {
    const payload=await readSmallJson(req);
    if(Object.keys(payload).some(key=>key!=="token")) {
      throw new IntakeError(400,"Invalid verification request.");
    }
    const session=await consumePhotoEmailVerification(req,payload.token);
    // Only the server controls a verified-email session. Photo upload APIs
    // still require their own readiness, scanner and weekly quota gates.
    const response=Response.json({
      verified:true,
      message:"Your email is verified. Photographs are not uploaded by this step.",
    },{headers:noStore});
    response.headers.append("Set-Cookie",
      PHOTO_EMAIL_COOKIE+"="+session+
      "; HttpOnly; Secure; SameSite=Lax; Path=/api/contribute/photo; Max-Age=86400");
    return response;
  }catch(error){return failure(error);}
}
export async function GET() {
  return Response.json({error:"Method not allowed."},{status:405,headers:noStore});
}
