import {connection} from "next/server";
import "server-only";
import {contributionDb,requireIntakeConfiguration} from "./contributions/intake";
import {orderMedia,type Media} from "../components/schools/mediaOrder";

export function mediaDb(){
  if(process.env.CTG_SCHOOL_MEDIA!=="1") throw Error("Media disabled");
  return contributionDb(requireIntakeConfiguration(process.env,{allowPaused:true}));
}
export function visibleMedia(columns:string,now:Date){
  return mediaDb().from("ctg_school_media").select(columns).eq("published",true)
    .or("expires.is.null,expires.gt."+now.toISOString().slice(0,10));
}
export async function schoolMedia(slug:string){
  if(process.env.CTG_SCHOOL_MEDIA==="1") await connection();
  const now=new Date();
  let rows:Media[]=[];
  if(process.env.CTG_SCHOOL_MEDIA==="1"){
    try {
      const {data,error}=await visibleMedia("id,kind,season,priority,title,caption,credit,alt",now)
        .eq("school",slug).order("created_at",{ascending:false}).abortSignal(AbortSignal.timeout(1800))
        .returns<Media[]>();
      if(!error && data) rows=data;
    } catch { /* Keep the original profile when media is unavailable. */ }
  }
  return orderMedia(rows,now.getUTCMonth()+1);
}