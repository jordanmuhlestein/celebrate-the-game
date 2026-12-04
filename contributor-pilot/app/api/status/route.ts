import { NextRequest } from "next/server";
import { assertPilotEnabled,assertSameOrigin,hashStatusToken,serviceClient,
  PublicError,responseError,noStore } from "../../../lib/server";

export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function POST(req:NextRequest){
  try {
    assertPilotEnabled();assertSameOrigin(req);
    const body=await req.json();
    if(typeof body.token!=="string" || !/^[a-zA-Z0-9_-]{40,60}$/.test(body.token)){
      throw new PublicError(400,"Invalid private status link.");
    }
    const {data,error}=await serviceClient().rpc("ctg_pilot_get_status",{
      p_token_hash:hashStatusToken(body.token)
    });
    if(error)throw new PublicError(503,"Status is temporarily unavailable.");
    if(!data)throw new PublicError(404,"This status link is invalid or expired.");
    return Response.json(data,{headers:noStore});
  }catch(e){return responseError(e);}
}
