import type { NextRequest } from "next/server";
import {
  failure,noStore,readSmallJson,IntakeError,
} from "@/lib/contributions/intake";
import { issuePhotoEmailVerification } from "@/lib/contributions/photo-email-verification";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function POST(req:NextRequest) {
  try {
    const payload=await readSmallJson(req);
    if(Object.keys(payload).some(key=>key!=="email")) {
      throw new IntakeError(400,"Please provide your email address.");
    }
    await issuePhotoEmailVerification(req,payload.email);
    // Same response whether an address is throttled or a message was sent.
    return Response.json({
      accepted:true,
      message:"If eligible, a verification link will arrive shortly. Check your inbox.",
    },{status:202,headers:noStore});
  }catch(error){return failure(error);}
}
export async function GET() {
  return Response.json({error:"Method not allowed."},{status:405,headers:noStore});
}
