import { NextRequest } from "next/server";
import { requireFounder,assertSameOrigin,serviceClient,PublicError,
  responseError,noStore } from "../../../lib/server";

export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(req:NextRequest){
  if(process.env.CTG_CONTRIBUTOR_PUBLIC_INTAKE_ONLY==="1")return Response.json({error:"Not found."},{status:404,headers:noStore});
  try{
    const editor=await requireFounder(req);
    const {data,error}=await serviceClient().rpc("ctg_pilot_editor_queue",{p_limit:70});
    if(error)throw new PublicError(503,"The private queue is unavailable.");
    return Response.json({editor:{id:editor.id,email:editor.email},submissions:data||[]},
      {headers:noStore});
  }catch(e){return responseError(e);}
}
export async function POST(req:NextRequest){
  if(process.env.CTG_CONTRIBUTOR_PUBLIC_INTAKE_ONLY==="1")return Response.json({error:"Not found."},{status:404,headers:noStore});
  try{
    assertSameOrigin(req);
    const editor=await requireFounder(req);
    const body=await req.json();
    if(typeof body.id!=="string" || !/^[0-9a-f]{8}-[0-9a-f-]{27,}$/.test(body.id) ||
       !["approve_draft","research","request_information","decline"].includes(body.action)){
      throw new PublicError(400,"Choose a valid editorial action.");
    }
    if(body.notes!=null && (typeof body.notes!=="string" || body.notes.length>3000)){
      throw new PublicError(400,"Editorial notes are too long.");
    }
    const {data,error}=await serviceClient().rpc("ctg_pilot_editor_decide",{
      p_submission_id:body.id,p_action:body.action,p_reviewer_id:editor.id,
      p_notes:body.notes||null
    });
    if(error)throw new PublicError(409,"The review could not be recorded.");
    return Response.json(data,{headers:noStore});
  }catch(e){return responseError(e);}
}
