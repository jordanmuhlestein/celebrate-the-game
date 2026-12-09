import {NextRequest} from "next/server";
import {requireFounder,assertSameOrigin,serviceClient,PublicError,responseError,noStore} from "../../../../lib/server";

export const runtime="nodejs";
export const dynamic="force-dynamic";

const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const REASONS=new Set([
  "privacy_concern","rights_dispute","technical_recheck",
  "content_safety_escalation",
]);

/**
 * Precautionary, non-reversible photo hold in the protected founder dashboard.
 * Unlike review/list/preview, this protective endpoint does not depend on the
 * photo-review feature switch: an emergency review pause cannot prevent the
 * founder from restricting access to an already-known photo.
 *
 * It cannot inspect unsafe originals, release a hold or publish an image.
 */
export async function POST(req:NextRequest) {
  try{
    assertSameOrigin(req);
    const founder=await requireFounder(req);
    const length=Number(req.headers.get("content-length")||0);
    if(!Number.isSafeInteger(length)||length>1024)
      throw new PublicError(413,"The private hold request is too large.");
    const raw=await req.text();
    if(raw.length>1024)
      throw new PublicError(413,"The private hold request is too large.");
    let input:unknown;
    try{input=JSON.parse(raw);}catch{throw new PublicError(400,"Invalid photo hold request.");}
    if(!input||typeof input!=="object"||Array.isArray(input))
      throw new PublicError(400,"Invalid photo hold request.");
    const body=input as Record<string,unknown>;
    if(Object.keys(body).some(key=>!["photoId","reason"].includes(key)) ||
       typeof body.photoId!=="string"||!UUID.test(body.photoId) ||
       typeof body.reason!=="string"||!REASONS.has(body.reason)) {
      throw new PublicError(400,"Choose a valid photograph and safety concern.");
    }
    const {data,error}=await serviceClient().rpc("ctg_photo_place_safety_hold",{
      p_photo_id:body.photoId,
      p_founder_id:founder.id,
      p_reason:body.reason,
    });
    if(error || data!==true)
      throw new PublicError(409,"This photograph could not be placed on hold.");
    return Response.json({
      held:true,publication:false,
      message:"Safety hold recorded. This photo is no longer eligible for private founder preview or publication.",
    },{headers:noStore});
  }catch(error){return responseError(error);}
}
export async function GET() {
  return Response.json({error:"Method not allowed."},{status:405,headers:noStore});
}
