import type {NextRequest} from "next/server";
import {
  requireFounder,assertSameOrigin,serviceClient,PublicError,responseError,noStore,
} from "../../../../lib/server";

export const runtime="nodejs";
export const dynamic="force-dynamic";

const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const CHANNELS=new Set(["ctg_website","ctg_official_social"]);
const RESOLUTIONS=new Set(["not_published","removed_from_ctg_owned_channel"]);

/** Private, non-photo editorial work. This does not download originals,
 * publish, delete, or call any social-network API. */
function requireRetractionQueue() {
  if(process.env.CTG_EDITOR_PHOTO_RETRACTIONS_ENABLED!=="1"){
    throw new PublicError(503,"Private photo withdrawal review is not active yet.");
  }
}

export async function GET(req:NextRequest) {
  try{
    await requireFounder(req);
    requireRetractionQueue();
    const {data,error}=await serviceClient()
      .from("ctg_photo_retraction_tasks")
      .select("photo_id,channel,created_at,status,resolution,reviewed_at")
      .order("created_at",{ascending:false}).limit(100);
    if(error)throw new PublicError(503,"The private withdrawal queue is unavailable.");
    // No emails, hashes, quarantine paths, sensitive captions or image data.
    return Response.json({tasks:data||[],publication:false},{headers:noStore});
  }catch(error){return responseError(error);}
}

export async function POST(req:NextRequest) {
  try{
    assertSameOrigin(req);
    const founder=await requireFounder(req);
    requireRetractionQueue();
    const length=Number(req.headers.get("content-length")||0);
    if(!Number.isSafeInteger(length)||length>2048)
      throw new PublicError(413,"This review note is too large.");
    const raw=await req.text();
    if(raw.length>2048)throw new PublicError(413,"This review note is too large.");
    let data:unknown;
    try{data=JSON.parse(raw);}catch{throw new PublicError(400,"Invalid retraction review.");}
    if(!data||typeof data!=="object"||Array.isArray(data))
      throw new PublicError(400,"Invalid retraction review.");
    const payload=data as Record<string,unknown>;
    if(Object.keys(payload).some(k=>!["photoId","channel","resolution","note"].includes(k))
      ||typeof payload.photoId!=="string"||!UUID.test(payload.photoId)
      ||typeof payload.channel!=="string"||!CHANNELS.has(payload.channel)
      ||typeof payload.resolution!=="string"||!RESOLUTIONS.has(payload.resolution)
      ||typeof payload.note!=="string"||payload.note.length>1000
      ||/[\u0000-\u001f\u007f]/.test(payload.note)) {
      throw new PublicError(400,"Choose a valid CTG-owned channel and review result.");
    }
    const {data:ok,error}=await serviceClient().rpc("ctg_photo_record_retraction_review",{
      p_photo_id:payload.photoId,
      p_founder_id:founder.id,
      p_channel:payload.channel,
      p_resolution:payload.resolution,
      p_note:payload.note,
    });
    if(error || ok!==true)throw new PublicError(409,
      "This withdrawal item cannot be marked reviewed.");
    return Response.json({
      saved:true,publication:false,automatedRemoval:false,
      message:"Your CTG-owned channel review was recorded privately. No external posts or photos were modified.",
    },{headers:noStore});
  }catch(error){return responseError(error);}
}
