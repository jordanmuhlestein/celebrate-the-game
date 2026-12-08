import {NextRequest} from "next/server";
import {requireFounder,serviceClient,PublicError,responseError,noStore} from "../../../../../../lib/server";

export const runtime="nodejs";
export const dynamic="force-dynamic";

const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const PRIVATE_PATH=/^safe\/[0-9a-f-]{36}\/[A-Za-z0-9_-]+\.webp$/;
const SAFE_BUCKET="ctg-fan-photo-safe-previews";
const MAX_PREVIEW=2*1024*1024;

/**
 * A protected server proxy, never a public or permanently signed image URL.
 * It rechecks safety eligibility and any rights withdrawal on every request,
 * and serves only a decoded+metadata-stripped DERIVATIVE from the safe bucket.
 *
 * Browser requests provide founder JWT via Authorization header, then render
 * an ephemeral Blob URL. Never put JWTs into query strings or <img> URLs.
 */
export async function GET(
  req:NextRequest,
  context:{params:Promise<{photoId:string}>},
) {
  try{
    await requireFounder(req);
    if(process.env.CTG_EDITOR_PHOTO_REVIEW_ENABLED!=="1")
      throw new PublicError(503,"Cleared photo previews are not available.");
    const {photoId}=await context.params;
    if(!UUID.test(photoId))throw new PublicError(400,"Invalid private photo reference.");
    const db=serviceClient();
    const {data,error}=await db.from("ctg_photo_founder_ready")
      .select("photo_id,safe_derivative_path")
      .eq("photo_id",photoId).maybeSingle();
    if(error||!data||typeof data.safe_derivative_path!=="string"||
      !PRIVATE_PATH.test(data.safe_derivative_path)||
      !data.safe_derivative_path.startsWith("safe/"+photoId+"/")) {
      throw new PublicError(404,"No cleared private preview is available.");
    }
    const {data:file,error:downloadError}=await db.storage
      .from(SAFE_BUCKET).download(data.safe_derivative_path);
    if(downloadError||!file||file.size<1||file.size>MAX_PREVIEW)
      throw new PublicError(404,"The cleared private preview is unavailable.");
    const bytes=Buffer.from(await file.arrayBuffer());
    if(bytes.byteLength<12||bytes.byteLength>MAX_PREVIEW ||
      bytes.toString("ascii",0,4)!=="RIFF"||
      bytes.toString("ascii",8,12)!=="WEBP") {
      throw new PublicError(404,"The private preview failed validation.");
    }
    // Safeguard against withdrawal or new safety hold during Storage fetch.
    const {data:current,error:currentError}=await db
      .from("ctg_photo_founder_ready")
      .select("safe_derivative_path").eq("photo_id",photoId).maybeSingle();
    if(currentError||current?.safe_derivative_path!==data.safe_derivative_path)
      throw new PublicError(404,"The photograph is no longer cleared.");
    return new Response(bytes,{status:200,headers:{
      ...noStore,
      "Content-Type":"image/webp",
      "Content-Disposition":"inline",
      "Content-Security-Policy":"default-src 'none'; sandbox",
      "X-Robots-Tag":"noindex, nofollow",
      "Referrer-Policy":"no-referrer",
      "Cross-Origin-Resource-Policy":"same-origin",
    }});
  }catch(error){return responseError(error);}
}
