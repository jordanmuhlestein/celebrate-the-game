import {NextRequest} from "next/server";
import {requireFounder,assertSameOrigin,serviceClient,PublicError,responseError,noStore} from "../../../../lib/server";

export const runtime="nodejs";
export const dynamic="force-dynamic";

/**
 * A separate operational enablement gate, off by default.
 * Being signed in to the regular text editor is not permission to view unsafe
 * image originals or to loosen safety requirements for contributor photos.
 */
function requireClearedPhotoQueue() {
  if(process.env.CTG_EDITOR_PHOTO_REVIEW_ENABLED!=="1") {
    throw new PublicError(503,"Private photograph review is not yet available.");
  }
}

export async function GET(req:NextRequest) {
  try{
    await requireFounder(req);
    requireClearedPhotoQueue();
    const {data,error}=await serviceClient()
      .from("ctg_photo_founder_ready")
      .select("photo_id,school_name,caption,original_filename,created_at,photographer_name,photographer_credit,credit_preference,identifiable_people,identifiable_children,license_version,editorial_status,last_reviewed_at")
      .order("created_at",{ascending:false}).limit(70);
    if(error)throw new PublicError(503,"The cleared photograph queue is unavailable.");
    // No original storage URLs, derivative paths, email identities or private
    // license text are ever returned to this UI.
    return Response.json({photos:data||[],limit:70,publication:false},{headers:noStore});
  }catch(error){return responseError(error);}
}

export async function POST(req:NextRequest) {
  try{
    assertSameOrigin(req);
    const founder=await requireFounder(req);
    requireClearedPhotoQueue();
    const length=Number(req.headers.get("content-length")||0);
    if(!Number.isFinite(length)||length>4096)
      throw new PublicError(413,"Editorial notes are too long.");
    // Route has no image upload capability. JSON is limited to a few KB.
    const raw=await req.text();
    if(raw.length>4096)throw new PublicError(413,"Editorial notes are too long.");
    let input:unknown;
    try{input=JSON.parse(raw);}catch{throw new PublicError(400,"Invalid editorial decision.");}
    if(!input||typeof input!=="object"||Array.isArray(input))
      throw new PublicError(400,"Invalid editorial decision.");
    const body=input as Record<string,unknown>;
    if(Object.keys(body).some(key=>!["photoId","action","note"].includes(key))
      ||typeof body.photoId!=="string"
      ||!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.photoId)
      ||!["approve_library","needs_follow_up","decline"].includes(String(body.action))
      ||typeof body.note!=="string"||body.note.length>3000) {
      throw new PublicError(400,"Choose a valid private photo decision and notes.");
    }
    const {data,error}=await serviceClient().rpc("ctg_photo_editorial_decide",{
      p_photo_id:body.photoId,p_founder_id:founder.id,
      p_action:body.action,p_note:body.note,
    });
    if(error || data!==true)
      throw new PublicError(409,"The photograph is not cleared for editorial review.");
    return Response.json({
      saved:true,publication:false,
      message:"Private editorial decision recorded; nothing was published.",
    },{headers:noStore});
  }catch(error){return responseError(error);}
}
