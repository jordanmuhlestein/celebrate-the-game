import { NextRequest } from "next/server";
import { createHash } from "node:crypto";
import {
  assertPilotEnabled,assertSameOrigin,verifyInvite,visitorDigest,newStatusToken,
  serviceClient,validateContribution,detectImageType,PublicError,
  responseError,noStore,text
} from "../../../lib/server";

export const runtime="nodejs";
export const dynamic="force-dynamic";

const LICENSE_VERSION="CTG-PILOT-DRAFT-1";
const LICENSE_TEXT="I confirm I am an adult photographer or have sufficient rights and authority to license this image. I retain copyright and grant Celebrate The Game a nonexclusive, royalty-free license to store and use my photograph on its website in related editorial content, including reasonable cropping and resizing. Optional permission for promotional and social uses is separate. Every image is reviewed before publication; CTG may decline to use it.";

export async function POST(req:NextRequest){
  let storagePath:string|undefined;
  try{
    assertPilotEnabled();
    assertSameOrigin(req);
    const length=Number(req.headers.get("content-length")||0);
    if(!Number.isFinite(length)||length>4_350_000)throw new PublicError(413,"Pilot submissions are limited to 4 MB.");
    const form=await req.formData();
    const invite=String(form.get("invite")||"");
    verifyInvite(invite);
    const fields:Record<string,unknown>={};
    for(const key of ["kind","school_name","title","description","evidence_notes",
      "proposed_correction_url","contributor_role","contributor_name","contributor_email"]){
      fields[key]=form.get(key);
    }
    fields.email_updates_opt_in=form.get("email_updates_opt_in")==="true";
    fields.mission_attested=form.get("mission_attested")==="true";
    const payload=validateContribution(fields);
    const rawPhoto=form.get("photo");
    const hasPhoto=rawPhoto instanceof File && rawPhoto.size>0;
    if(payload.kind==="photo" && !hasPhoto)throw new PublicError(400,"Please select a photograph.");
    if(payload.kind!=="photo" && hasPhoto)throw new PublicError(400,"Choose the photograph contribution type.");
    let fileBytes:Uint8Array|undefined;
    let fileType:string|undefined;
    let rightsHolder:string|undefined;
    let creditPref:string|undefined;
    if(hasPhoto){
      if(process.env.CTG_CONTRIBUTOR_PUBLIC_INTAKE_ONLY==="1")throw new PublicError(403,"Photograph submissions are not available in this invited pilot.");
      if(process.env.CTG_CONTRIBUTOR_PHOTOS_ENABLED!=="1"){
        throw new PublicError(403,"Photo uploads remain closed pending photo-license approval.");
      }
      if(rawPhoto.size>4*1024*1024)throw new PublicError(413,"The pilot accepts images up to 4 MB.");
      fileBytes=new Uint8Array(await rawPhoto.arrayBuffer());
      fileType=detectImageType(fileBytes)??undefined;
      if(!fileType || (rawPhoto.type && rawPhoto.type!==fileType)){
        throw new PublicError(400,"The image must be a genuine JPEG, PNG or WebP.");
      }
      if(form.get("has_rights")!=="true"||form.get("website_license")!=="true"){
        throw new PublicError(400,"Photo ownership and website permission must both be confirmed.");
      }
      rightsHolder=text(form.get("rights_holder"),"rights holder",160,true)!;
      creditPref=text(form.get("credit_preference"),"photo credit",40,true)!;
      if(!["name","verified_organization","none"].includes(creditPref)){
        throw new PublicError(400,"Choose a valid photo credit preference.");
      }
    }

    const {token,hash}=newStatusToken();
    const db=serviceClient();
    const {data,error}=await db.rpc("ctg_pilot_enqueue",{
      p_payload:payload,
      p_token_hash:hash,
      p_visitor_digest:visitorDigest(req),
      p_expires_at:new Date(Date.now()+30*24*60*60*1000).toISOString()
    });
    if(error||!data?.id)throw new PublicError(503,"We could not securely record that contribution.");
    if(hasPhoto && fileBytes && fileType && rightsHolder && creditPref){
      // Original files are NEVER publicly served. No image is marked scanned/clean
      // here; a separately reviewed pipeline will sanitize and inspect them.
      const ext=fileType==="image/jpeg"?"jpg":fileType==="image/png"?"png":"webp";
      storagePath=`quarantine/${data.id}/${crypto.randomUUID()}.${ext}`;
      const {error:uploadError}=await db.storage.from("ctg-contributions-quarantine")
        .upload(storagePath,fileBytes,{contentType:fileType,upsert:false});
      if(uploadError)throw new PublicError(503,"Private photo upload was unsuccessful.");
      const digest=createHash("sha256").update(fileBytes).digest("hex");
      const fileName=rawPhoto.name.replace(/[^a-zA-Z0-9._ -]/g,"_").slice(0,190)||"photograph";
      const {error:attachError}=await db.rpc("ctg_pilot_attach_photo",{
        p_submission_id:data.id,
        p_details:{
          object_path:storagePath,original_filename:fileName,mime_type:fileType,
          byte_size:fileBytes.length,sha256:digest
        },
        p_consent:{
          agreement_version:LICENSE_VERSION,rights_holder:rightsHolder,
          affirms_legal_age_and_authority:true,website_license_granted:true,
          promotional_license_granted:form.get("promotional_license")==="true",
          public_credit_preference:creditPref,
          consent_text_snapshot:LICENSE_TEXT,
          contributor_attestation:"Contributor checked both ownership and website-license boxes."
        }
      });
      if(attachError){
        await db.storage.from("ctg-contributions-quarantine").remove([storagePath]);
        storagePath=undefined;
        throw new PublicError(503,"We couldn't finish recording the photo permissions.");
      }
    }
    return Response.json({
      received:true,
      statusUrl:`/status#token=${encodeURIComponent(token)}`
    },{status:201,headers:noStore});
  }catch(error){
    if(storagePath){
      try{await serviceClient().storage.from("ctg-contributions-quarantine").remove([storagePath]);}
      catch{/* do not disclose storage errors to contributors */}
    }
    return responseError(error);
  }
}