import type {NextRequest} from "next/server";
import {failure,IntakeError,noStore} from "@/lib/contributions/intake";
import {requireVerifiedPhotoEmailSession} from "@/lib/contributions/photo-email-verification";

export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function POST(req:NextRequest) {
  try {
    await requireVerifiedPhotoEmailSession(req);
    return Response.json({verified:true},{headers:noStore});
  }catch(error) {
    if(error instanceof IntakeError && error.statusCode===401) {
      return Response.json({verified:false},{headers:noStore});
    }
    return failure(error);
  }
}
export async function GET() {
  return Response.json({error:"Method not allowed."},{status:405,headers:noStore});
}
