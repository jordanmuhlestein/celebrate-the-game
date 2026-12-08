import type {NextRequest} from "next/server";
import {failure,noStore,readSmallJson} from "@/lib/contributions/intake";
import {finalizePrivatePhotoUpload} from "@/lib/contributions/photo-direct-upload";

export const runtime="nodejs";
export const dynamic="force-dynamic";

export async function POST(req:NextRequest){
  try{
    const payload=await readSmallJson(req);
    const result=await finalizePrivatePhotoUpload(req,payload);
    return Response.json({received:true,...result,publication:false},
      {status:202,headers:noStore});
  }catch(error){return failure(error);}
}
export async function GET(){
  return Response.json({error:"Method not allowed."},{status:405,headers:noStore});
}
