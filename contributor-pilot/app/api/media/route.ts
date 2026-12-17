import { NextRequest } from "next/server";
import { requireFounder, assertSameOrigin, serviceClient, PublicError, responseError, noStore } from "../../../lib/server";

export const dynamic = "force-dynamic";
const table = "ctg_school_media";
const bucket = "ctg-school-media";
const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
function invalid(message:string):never { throw new PublicError(400,message); }

export async function GET(req:NextRequest) {
  try {
    await requireFounder(req);
    const db = serviceClient();
    const id = req.nextUrl.searchParams.get("id");
    if (id) {
      if (!uuid.test(id)) invalid("Unknown image.");
      const result = await db.storage.from(bucket).download(id);
      if (!result.data) throw new PublicError(404,"Image unavailable.");
      return new Response(result.data,{headers:{...noStore,"Content-Type":"image/webp"}});
    }
    const school = req.nextUrl.searchParams.get("school");
    if (!school || !/^[a-z0-9-]{1,100}$/.test(school)) invalid("Select a school.");
    const {data,error} = await db.from(table).select("*").eq("school",school).order("created_at",{ascending:false});
    if(error) throw error;
    return Response.json(data,{headers:noStore});
  } catch(e) { return responseError(e); }
}

export async function POST(req:NextRequest) {
  try {
    assertSameOrigin(req);
    const founder = await requireFounder(req);
    if(Number(req.headers.get("content-length"))>3100000) invalid("Please use a smaller image.");
    const form = await req.formData();
    function field(name:string) {
      const v = form.get(name) ?? "";
      if(typeof v !== "string" || v.length>3000) invalid("Check "+name);
      return v.trim();
    }
    const db = serviceClient();
    const id = field("id");
    if(id && !uuid.test(id)) invalid("Unknown image.");
    const action = field("action");
    if(action==="withdraw" && id) {
      const {error} = await db.from(table).update({published:false}).eq("id",id).select("id").single();
      if(error) throw error;
      return Response.json({ok:true},{headers:noStore});
    }
    const published = action==="publish";
    if(!published && action!=="draft") invalid("Choose draft or publish.");
    const school=field("school"), kind=field("kind"), expires=field("expires")||null;
    const priority=Number(field("priority"));
    if(!/^[a-z0-9-]{1,100}$/.test(school) || !["photo","logo"].includes(kind) ||
       !Number.isInteger(priority) || Math.abs(priority)>999) invalid("Check the school, type and priority.");
    const details = {title:field("title"),caption:field("caption"),alt:field("alt"),credit:field("credit"),
      rights_owner:field("rights_owner"),evidence:field("evidence"),restrictions:field("restrictions"),
      season:kind==="logo"?"any":field("season"),priority,expires,published};
    if(published && (field("confirmed")!==kind || !details.title || !details.alt || !details.credit ||
       !details.rights_owner || !details.evidence || (kind==="photo" && !details.caption) ||
       (expires && expires<=new Date().toISOString().slice(0,10)))) {
      invalid("Complete the caption, credits and permission fields and confirm current rights.");
    }
    const values = {...details,...(published?{approved_by:founder.id,approved_at:new Date().toISOString()}:{})};
    if(id) {
      const {error}=await db.from(table).update(values).eq("id",id).eq("school",school).eq("kind",kind).select("id").single();
      if(error) throw error;
    } else {
      const file=form.get("image");
      if(!(file instanceof File) || file.size>3000000 || file.type!=="image/webp") invalid("Choose a smaller WebP image.");
      const bytes=Buffer.from(await file.arrayBuffer());
      if(bytes.toString("ascii",0,4)!=="RIFF" || bytes.toString("ascii",8,12)!=="WEBP" ||
        bytes.readUInt32LE(4)!==bytes.length-8) invalid("Invalid image.");
      const key=crypto.randomUUID();
      const storage=db.storage.from(bucket);
      const upload=await storage.upload(key,bytes,{contentType:"image/webp"});
      if(upload.error) throw upload.error;
      const {error}=await db.from(table).insert({...values,id:key,school,kind});
      if(error) { await storage.remove([key]); throw error; }
    }
    return Response.json({ok:true},{headers:noStore});
  } catch(e) { return responseError(e); }
}