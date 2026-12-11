import { NextRequest } from "next/server";
import { requireFounder,assertSameOrigin,serviceClient,PublicError,
  responseError,noStore } from "../../../lib/server";

export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(req:NextRequest){
  try{
    const editor=await requireFounder(req);
    const {data,error}=await serviceClient().rpc("ctg_pilot_editor_queue",{p_limit:70});
    if(error)throw new PublicError(503,"The private queue is unavailable.");
    return Response.json({editor:{id:editor.id,email:editor.email},submissions:data||[]},
      {headers:noStore});
  }catch(e){return responseError(e);}
}
export async function POST(req:NextRequest){
  try{
    assertSameOrigin(req);
    const editor=await requireFounder(req);
    const body=await req.json();
    if(typeof body.id!=="string" || !/^[0-9a-f]{8}-[0-9a-f-]{27,}$/.test(body.id) ||
       !["approve_draft","research","request_information","decline","mark_published"].includes(body.action)){
      throw new PublicError(400,"Choose a valid editorial action.");
    }
    if(body.notes!=null && (typeof body.notes!=="string" || body.notes.length>3000)){
      throw new PublicError(400,"Editorial notes are too long.");
    }
    if(body.action==="mark_published"){
      const rawUrl=typeof body.publishedUrl==="string"?body.publishedUrl.trim():"";
      const url=rawUrl.length<=2048?URL.parse(rawUrl):null;
      if(!url || url.origin!=="https://celebratethegame.org" || url.username || url.password ||
          url.pathname==="/" || url.href.length>2048){
        throw new PublicError(400,"Enter a live story URL on https://celebratethegame.org.");
      }
      const {data,error}=await serviceClient().rpc("ctg_pilot_editor_mark_published",{
        p_submission_id:body.id,p_reviewer_id:editor.id,p_url:url.href,p_notes:body.notes||null
      });
      if(error)throw new PublicError(409,"Unable to record publication. Check that the submission is approved for draft.");
      return Response.json(data,{headers:noStore});
    }
    const {data,error}=await serviceClient().rpc("ctg_pilot_editor_decide",{
      p_submission_id:body.id,p_action:body.action,p_reviewer_id:editor.id,
      p_notes:body.notes||null
    });
    if(error)throw new PublicError(409,"The review could not be recorded.");
    return Response.json(data,{headers:noStore});
  }catch(e){return responseError(e);}
}
