import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

const DEV_REF = "wkgyajmdxygnbfwxdgrz";
const DEV_URL = `https://${DEV_REF}.supabase.co`;

export const noStore = {"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"};

export class PublicError extends Error {
  constructor(public statusCode:number,message:string){super(message);}
}
export function assertPilotEnabled() {
  const p=process.env;
  const publicIntakeOnly=p.CTG_CONTRIBUTOR_PUBLIC_INTAKE_ONLY==="1";
  const expires=p.CTG_CONTRIBUTOR_INVITE_EXPIRES_AT;
  if(publicIntakeOnly && (p.VERCEL_ENV!=="preview" ||
     p.CTG_CONTRIBUTOR_PHOTOS_ENABLED==="1" ||
     p.NEXT_PUBLIC_CTG_PILOT_PHOTOS==="1" ||
     !expires || !Number.isFinite(Date.parse(expires)) || Date.now()>=Date.parse(expires))){
    throw new PublicError(503,"The invited contributor pilot is not currently accepting submissions.");
  }
  if (p.CTG_CONTRIBUTOR_PILOT_ENABLED !== "1" ||
      p.CTG_CONTRIBUTOR_TARGET !== "development" ||
      p.NEXT_PUBLIC_CTG_DEV_SUPABASE_URL !== DEV_URL ||
      p.VERCEL_ENV === "production" ||
      p.CTG_PREVIEW_FIXTURES === "1" || p.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1" ||
      !p.CTG_CONTRIBUTOR_DEV_SERVICE_ROLE_KEY ||
      (!publicIntakeOnly && !p.NEXT_PUBLIC_CTG_DEV_SUPABASE_ANON_KEY)) {
    throw new PublicError(503,"The private contributor pilot is not configured.");
  }
}
export function serviceClient():SupabaseClient {
  assertPilotEnabled();
  return createClient(DEV_URL,process.env.CTG_CONTRIBUTOR_DEV_SERVICE_ROLE_KEY!,{
    auth:{persistSession:false,autoRefreshToken:false},
  });
}
export function publicClient():SupabaseClient {
  if(process.env.CTG_CONTRIBUTOR_PUBLIC_INTAKE_ONLY==="1")throw new PublicError(404,"Not found.");
  assertPilotEnabled();
  return createClient(DEV_URL,process.env.NEXT_PUBLIC_CTG_DEV_SUPABASE_ANON_KEY!,{
    auth:{persistSession:false,autoRefreshToken:false},
  });
}
export function assertSameOrigin(req:NextRequest){
  const origin=req.headers.get("origin");
  const allowed=process.env.CTG_CONTRIBUTOR_PILOT_ORIGIN;
  if(!allowed||!origin||allowed!==origin || new URL(req.url).origin!==allowed){
    throw new PublicError(403,"Request origin not authorized for the pilot.");
  }
  if(req.headers.get("sec-fetch-site") === "cross-site"){
    throw new PublicError(403,"Cross-site submissions are unavailable.");
  }
}
export function verifyInvite(code:string){
  if(process.env.CTG_CONTRIBUTOR_PUBLIC_INTAKE_ONLY==="1"){
    const expires=process.env.CTG_CONTRIBUTOR_INVITE_EXPIRES_AT;
    if(!expires || !Number.isFinite(Date.parse(expires)) || Date.now()>=Date.parse(expires))
      throw new PublicError(403,"This pilot invitation has expired.");
  }
  const expected=process.env.CTG_CONTRIBUTOR_INVITE_SHA256;
  if(!expected || !/^[a-f0-9]{64}$/.test(expected) ||
    typeof code!=="string" || code.length<20 || code.length>120) {
    throw new PublicError(403,"A valid pilot invitation is required.");
  }
  const actual=createHash("sha256").update(code).digest();
  if(!timingSafeEqual(actual,Buffer.from(expected,"hex"))){
    throw new PublicError(403,"The pilot invitation could not be verified.");
  }
}
export function hashStatusToken(token:string){
  return createHash("sha256").update(token).digest("hex");
}
export function newStatusToken(){
  const token=randomBytes(32).toString("base64url");
  return {token,hash:hashStatusToken(token)};
}
export function visitorDigest(req:NextRequest){
  const salt=process.env.CTG_CONTRIBUTOR_RATE_LIMIT_SECRET;
  if(!salt || salt.length<32)throw new PublicError(503,"Pilot rate limiting is not configured.");
  // The final hop is used rather than trusting an arbitrary user-supplied first IP.
  const lastForwarded=req.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim();
  const ip=req.headers.get("x-real-ip") || lastForwarded || "unresolved";
  return createHmac("sha256",salt).update(ip).digest("hex");
}
export async function requireFounder(req:NextRequest){
  if(process.env.CTG_CONTRIBUTOR_PUBLIC_INTAKE_ONLY==="1")throw new PublicError(404,"Not found.");
  assertPilotEnabled();
  const token=req.headers.get("authorization")?.match(/^Bearer ([A-Za-z0-9_.\-]+)$/)?.[1];
  if(!token)throw new PublicError(401,"Google sign-in is required.");
  const {data,error}=await publicClient().auth.getUser(token);
  if(error || !data.user)throw new PublicError(401,"Your sign-in session has expired.");
  const user=data.user;
  const permitted=(process.env.CTG_CONTRIBUTOR_EDITOR_IDS || "").split(",").map(x=>x.trim()).filter(Boolean);
  const googleIdentity=user.identities?.some(i=>i.provider==="google");
  if(!permitted.includes(user.id) || !user.email_confirmed_at || !googleIdentity){
    throw new PublicError(403,"This Google account is not approved for editorial access.");
  }
  return {id:user.id,email:user.email || ""};
}
export function text(value:unknown,label:string,max:number,required=false):string|null {
  if(typeof value!=="string") {
    if(value==null&&!required)return null;
    throw new PublicError(400,`Invalid ${label}.`);
  }
  const clean=value.trim();
  if(clean.length>max || (required && !clean))throw new PublicError(400,`Invalid ${label}.`);
  return clean || null;
}
export function validateContribution(data:Record<string,unknown>){
  if(data.mission_attested!==true)throw new PublicError(400,"Please accept CTG's truthful and respectful contributor promise.");
  const kind=text(data.kind,"type",20,true);
  if(!["story","photo","correction"].includes(kind||""))throw new PublicError(400,"Select a contribution type.");
  const school_name=text(data.school_name,"school name",160,true)!;
  if(school_name.length<2)throw new PublicError(400,"School name is too short.");
  const description=text(data.description,"description",6000,true)!;
  if(description.length<5)throw new PublicError(400,"Please provide a little more detail.");
  const role=text(data.contributor_role,"affiliation",30);
  if(role && !["fan","alumnus","student","university_representative","photographer","other"].includes(role))throw new PublicError(400,"Invalid affiliation.");
  const email=text(data.contributor_email,"email",254);
  if(email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw new PublicError(400,"Please enter a valid email.");
  if(data.email_updates_opt_in===true && !email)throw new PublicError(400,"An email is needed for updates.");
  let correction:string|null=null;
  if(kind==="correction"){
    const raw=text(data.proposed_correction_url,"article link",600,true)!;
    try{
      const u=new URL(raw);
      if(u.protocol!=="https:" || !["celebratethegame.org","www.celebratethegame.org"].includes(u.hostname) ||
         u.port || u.username || u.password)throw Error("Unsafe link");
      correction=u.toString();
    }catch{throw new PublicError(400,"Please link to a CTG article using HTTPS.");}
  }
  return {
    kind, school_name,
    title:text(data.title,"title",180),
    description,evidence_notes:text(data.evidence_notes,"sources",4000),
    proposed_correction_url:correction,
    contributor_role:role,
    contributor_name:text(data.contributor_name,"contributor name",160),
    contributor_email:email,
    email_updates_opt_in:data.email_updates_opt_in===true
  };
}
export function detectImageType(bytes:Uint8Array):"image/jpeg"|"image/png"|"image/webp"|null {
  if(bytes.length<12)return null;
  if(bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff)return "image/jpeg";
  if([137,80,78,71,13,10,26,10].every((v,i)=>bytes[i]===v))return "image/png";
  if(String.fromCharCode(...bytes.subarray(0,4))==="RIFF" &&
     String.fromCharCode(...bytes.subarray(8,12))==="WEBP")return "image/webp";
  return null;
}
export function responseError(error:unknown){
  const isPublic=error instanceof PublicError;
  return Response.json({error:isPublic?error.message:"Unable to complete this private pilot action."},
     {status:isPublic?error.statusCode:500,headers:noStore});
}
