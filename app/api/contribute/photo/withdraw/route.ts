import type {NextRequest} from "next/server";
import {failure,noStore,readSmallJson} from "@/lib/contributions/intake";
import {withdrawOwnedPhoto} from "@/lib/contributions/photo-withdrawal";

export const runtime="nodejs";
export const dynamic="force-dynamic";

export async function POST(req:NextRequest){
  try {
    const payload=await readSmallJson(req);
    const result=await withdrawOwnedPhoto(req,payload);
    // The response intentionally does not disclose which photo IDs exist.
    return Response.json(result,{status:202,headers:noStore});
  }catch(error){return failure(error);}
}
export async function GET() {
  return Response.json({error:"Method not allowed."},{status:405,headers:noStore});
}
