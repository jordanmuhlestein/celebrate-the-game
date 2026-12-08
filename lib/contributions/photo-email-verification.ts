import "server-only";
import { createHash, createHmac, randomBytes } from "node:crypto";
import type { NextRequest } from "next/server";
import {
  contributionDb, IntakeError, requireIntakeConfiguration, requireSameOrigin,
  visitorDigest,
} from "@/lib/contributions/intake";

export const PHOTO_EMAIL_COOKIE = "ctg_photo_email_session";
export const PHOTO_EMAIL_TOKEN_TTL_MINUTES = 20;

export function normalizePhotoEmail(value: unknown): string {
  if (typeof value !== "string" || value.length > 254) {
    throw new IntakeError(400,"Please provide a valid email address.");
  }
  const email = value.trim().toLowerCase();
  if (email.length > 254 || email.length < 6 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      /[\u0000-\u001f\u007f]/.test(email)) {
    throw new IntakeError(400,"Please provide a valid email address.");
  }
  return email;
}

export function digestPhotoEmail(email: string, secret: string): string {
  if (typeof secret !== "string" || secret.length < 32) {
    throw new Error("Photo email protection is not configured.");
  }
  return createHmac("sha256",secret).update("ctg-photo-email-v1:" + normalizePhotoEmail(email)).digest("hex");
}

export function createPhotoEmailSecret() {
  const token = randomBytes(32).toString("base64url");
  return {token,digest:createHash("sha256").update(token).digest("hex")};
}

export function validPhotoEmailSecret(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9_-]{43}$/.test(value);
}

export function digestPhotoToken(token: string): string {
  if (!validPhotoEmailSecret(token)) {
    throw new IntakeError(400,"The email verification link is invalid.");
  }
  return createHash("sha256").update(token).digest("hex");
}

export function requirePhotoEmailConfig(req: NextRequest) {
  // Deliberately separate from CTG_PHOTO_LAUNCH_READY. Email verification can
  // be staged/tested without authorizing any image upload or founder preview.
  if (process.env.CTG_PHOTO_EMAIL_VERIFICATION_ENABLED !== "1") {
    throw new IntakeError(503,"Photo email verification is not available yet.");
  }
  const intake = requireIntakeConfiguration(process.env,{allowPaused:true});
  requireSameOrigin(req,intake);
  const apiKey=process.env.CTG_EDITOR_RESEND_API_KEY || process.env.RESEND_API_KEY;
  const from=process.env.CTG_PHOTO_EMAIL_FROM || process.env.CTG_EDITOR_EMAIL_FROM;
  if (!apiKey?.startsWith("re_") || !from || !/^[^\s@]+@celebratethegame\.org$/i.test(from)) {
    throw new IntakeError(503,"Photo email delivery is not yet configured.");
  }
  return {intake,apiKey,from};
}

export async function issuePhotoEmailVerification(
  req: NextRequest, rawEmail: unknown,
): Promise<boolean> {
  const {intake,apiKey,from}=requirePhotoEmailConfig(req);
  const email=normalizePhotoEmail(rawEmail);
  const emailDigest=digestPhotoEmail(email,intake.rateSecret);
  const visitor=visitorDigest(req,intake.rateSecret);
  const secret=createPhotoEmailSecret();
  const db=contributionDb(intake);
  const {data:challenge,error}=await db.rpc("ctg_photo_email_issue",{
    p_email_digest:emailDigest,p_visitor_digest:visitor,p_token_digest:secret.digest,
  });
  if (error) throw new IntakeError(503,"Email verification is temporarily unavailable.");
  if (!challenge) return false; // Uniform public response, no rate-limit enumeration.

  const verifyUrl = intake.origin + "/contribute/verify-photo-email#token=" + secret.token;
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),5000);
  try {
    const response=await fetch("https://api.resend.com/emails",{
      method:"POST",signal:controller.signal,
      headers:{"Authorization":"Bearer "+apiKey,
        "Content-Type":"application/json",
        "Idempotency-Key":"ctg-photo-email-"+challenge},
      body:JSON.stringify({
        from,to:[email],
        subject:"Verify your email for Celebrate The Game photographs",
        text:"Welcome to Celebrate The Game!\n\nTo verify your email before contributing a photograph, open this private link within 20 minutes:\n\n"+verifyUrl+"\n\nIf you did not request this, ignore this email. No photograph has been submitted or published.",
      }),
    });
    if(!response.ok) {
      throw new IntakeError(503,"We couldn't send the verification email right now.");
    }
  } catch(error) {
    if(error instanceof IntakeError) throw error;
    throw new IntakeError(503,"We couldn't send the verification email right now.");
  } finally {
    clearTimeout(timeout);
  }
  return true;
}

export async function consumePhotoEmailVerification(
  req: NextRequest, rawToken: unknown,
): Promise<string> {
  const {intake}=requirePhotoEmailConfig(req);
  if(!validPhotoEmailSecret(rawToken)) {
    throw new IntakeError(400,"The email verification link is invalid.");
  }
  const session=createPhotoEmailSecret();
  const {data:ok,error}=await contributionDb(intake).rpc("ctg_photo_email_consume",{
    p_token_digest:digestPhotoToken(rawToken),
    p_session_digest:session.digest,
  });
  if(error)throw new IntakeError(503,"Email verification is temporarily unavailable.");
  if(ok !== true)throw new IntakeError(410,"This verification link has expired or was already used.");
  return session.token;
}

/** Future upload APIs must recheck this with service credentials and server-side
 * quota reservation, never trust a browser's claim that an email was verified. */
export async function requireVerifiedPhotoEmailSession(req:NextRequest):Promise<string> {
  // A previously verified contributor must be able to withdraw even if
  // Resend is temporarily unavailable or its sending key is being rotated.
  // Still require the independent email feature flag and same-origin checks.
  if(process.env.CTG_PHOTO_EMAIL_VERIFICATION_ENABLED!=="1") {
    throw new IntakeError(503,"Photo email verification is not available yet.");
  }
  const intake=requireIntakeConfiguration(process.env,{allowPaused:true});
  requireSameOrigin(req,intake);
  const token=req.cookies.get(PHOTO_EMAIL_COOKIE)?.value;
  if(!validPhotoEmailSecret(token)) throw new IntakeError(401,"Verify your email before submitting photographs.");
  const {data,error}=await contributionDb(intake)
    .from("ctg_photo_email_sessions")
    .select("email_digest")
    .eq("session_digest",digestPhotoToken(token))
    .gt("expires_at",new Date().toISOString())
    .is("revoked_at",null)
    .maybeSingle();
  if(error || !data?.email_digest)throw new IntakeError(401,"Your verification has expired. Please verify your email again.");
  return data.email_digest as string;
}
