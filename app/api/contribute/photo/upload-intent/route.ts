import type {NextRequest} from "next/server";
import {failure,noStore,readSmallJson} from "@/lib/contributions/intake";
import {prepareSignedPhotoUpload} from "@/lib/contributions/photo-direct-upload";

export const runtime="nodejs";
export const dynamic="force-dynamic";

export async function POST(req:NextRequest){
  try{
    const payload=await readSmallJson(req);
    const upload=await prepareSignedPhotoUpload(req,payload);
    return Response.json({upload,notice:"This is a private quarantine upload, not a public photo."},
      {headers:noStore});
  }catch(error){return failure(error);}
}
export async function GET(){
  return Response.json({error:"Method not allowed."},{status:405,headers:noStore});
}
