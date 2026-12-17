import {getApprovedSchoolLogo} from "./schoolIdentity";
import {connection} from "next/server";
import "server-only";
import {contributionDb,requireIntakeConfiguration} from "@/lib/contributions/intake";
import {orderMedia,type Media} from "../components/schools/mediaOrder";

export function mediaDb(){
  if(process.env.CTG_SCHOOL_MEDIA!=="1") throw Error("Media disabled");
  return contributionDb(requireIntakeConfiguration(process.env,{allowPaused:true}));
}
export function visibleMedia(columns:string,now:Date){
  return mediaDb().from("ctg_school_media").select(columns).eq("published",true)
    .or("expires.is.null,expires.gt."+now.toISOString().slice(0,10));
}
// A stored logo is eligible only for the profile on ivory. Never override an existing registry entry.
export function allowedAsset(row:Media & {school:string;approved_at:string;expires:string|null;rights_owner:string;evidence:string},now:Date){
  if(row.kind==="photo") return true;
  const slug=row.school;
  if(!row.approved_at || getApprovedSchoolLogo(slug,"profile",now)) return false;
  return !!getApprovedSchoolLogo(slug,"profile",now,{[slug]:{
    schoolSlug:slug,schoolName:slug,status:"approved",licensor:row.rights_owner,
    licenseReference:row.evidence,approvedAt:row.approved_at.slice(0,10),
    permittedUses:["profile"],assets:[{variant:"primary",background:"ivory",
      src:`/approved-school-logos/${slug}/${row.id}.webp`,assetSource:row.evidence,
      assetApprovalReference:row.evidence,permittedUses:["profile"]}]
  }});
}
export const columns="id,kind,season,priority,title,caption,credit,alt,school,approved_at,expires,rights_owner,evidence";
export async function schoolMedia(slug:string){
  if(process.env.CTG_SCHOOL_MEDIA==="1") await connection();
  const now=new Date();
  let rows:Media[]=[];
  if(process.env.CTG_SCHOOL_MEDIA==="1"){
    try {
      const {data,error}=await visibleMedia(columns,now)
        .eq("school",slug).order("created_at",{ascending:false}).abortSignal(AbortSignal.timeout(1800))
        .returns<Parameters<typeof allowedAsset>[0][]>();
      if(!error && data) rows=data.filter(row=>allowedAsset(row,now)).map(({id,kind,season,priority,title,caption,credit,alt})=>({id,kind,season,priority,title,caption,credit,alt}));
    } catch { /* Keep the original profile when media is unavailable. */ }
  }
  return orderMedia(rows,now.getUTCMonth()+1);
}