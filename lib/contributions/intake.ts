import "server-only";
import { createHash, createHmac, randomBytes } from "node:crypto";
import { isIP } from "node:net";
import { createClient } from "@supabase/supabase-js";
import type { NextRequest } from "next/server";

const CONTENT_REF = "uvyojkqnuaxxellhomsp";
// An isolated contributor-only project: the former private pilot, now reserved
// for text-only contribution intake. Never use the CTG content database.
const CONTRIBUTORS_REF = "wkgyajmdxygnbfwxdgrz";
const CANONICAL_ORIGINS = ["https://celebratethegame.org", "https://www.celebratethegame.org"];
const MAX_BODY_BYTES = 18000;

export const noStore = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Robots-Tag": "noindex, nofollow",
};

export class IntakeError extends Error {
  constructor(public statusCode: number, message: string) { super(message); }
}
export function failure(error: unknown) {
  const publicError = error instanceof IntakeError;
  return Response.json(
    { error: publicError ? error.message : "We couldn't process that request." },
    { status: publicError ? error.statusCode : 500, headers: noStore },
  );
}

export function requireIntakeConfiguration(env: NodeJS.ProcessEnv = process.env, options: { allowPaused?: boolean } = {}) {
  // A writable Vercel preview or development-to-production crossover is never allowed.
  if ((env.CTG_CONTRIBUTE_INTAKE_ENABLED !== "1" && !options.allowPaused) ||
      env.CTG_CONTRIBUTE_MODE !== "public_beta" ||
      env.VERCEL_ENV !== "production" ||
      env.CTG_PREVIEW_FIXTURES === "1" ||
      env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1") {
    throw new IntakeError(503, "Contributions will open after our private pilot.");
  }
  const origin = env.CTG_CONTRIBUTE_SITE_ORIGIN;
  const dbUrl = env.CTG_CONTRIBUTE_DB_URL;
  const secret = env.CTG_CONTRIBUTE_DB_SECRET_KEY;
  const rateSecret = env.CTG_CONTRIBUTE_RATE_SECRET;
  if (!origin || !CANONICAL_ORIGINS.includes(origin) ||
      !dbUrl || dbUrl !== `https://${CONTRIBUTORS_REF}.supabase.co` ||
      dbUrl.includes(CONTENT_REF) ||
      dbUrl === env.NEXT_PUBLIC_SUPABASE_URL ||
      env.CTG_CONTRIBUTE_REPURPOSED_DB_APPROVED !== "1" ||
      !secret || secret.length < 30 ||
      !rateSecret || rateSecret.length < 32) {
    throw new IntakeError(503, "Contributor intake is not safely configured.");
  }
  return { origin, dbUrl, secret, rateSecret };
}
type Config = ReturnType<typeof requireIntakeConfiguration>;

export function requireSameOrigin(req: NextRequest, config: Config) {
  const origin = req.headers.get("origin");
  if (!origin || origin !== config.origin ||
      new URL(req.url).origin !== config.origin ||
      req.headers.get("sec-fetch-site") === "cross-site") {
    throw new IntakeError(403, "This submission must come from the CTG website.");
  }
}

export function visitorDigest(req: NextRequest, secret: string) {
  // Vercel overwrites X-Forwarded-For, and provides its own forwarding
  // header. Never use a visitor-provided value or persist the raw address.
  const forwarded = req.headers.get("x-vercel-forwarded-for") || req.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",").at(-1)?.trim();
  if (process.env.VERCEL_ENV !== "production" || !ip || !isIP(ip)) {
    throw new IntakeError(503, "Submission rate limiting is temporarily unavailable.");
  }
  return createHmac("sha256", secret).update(ip).digest("hex");
}

export async function readSmallJson(req: NextRequest): Promise<Record<string, unknown>> {
  if (req.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    throw new IntakeError(415, "Please use the contribution form.");
  }
  const length = Number(req.headers.get("content-length") || 0);
  if (!Number.isFinite(length) || length > MAX_BODY_BYTES) {
    throw new IntakeError(413, "This submission is too large.");
  }
  if (!req.body) throw new IntakeError(400, "No contribution was provided.");
  const reader = req.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let total = 0;
  let raw = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new IntakeError(413, "This submission is too large.");
      }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
  } catch (error) {
    if (error instanceof IntakeError) throw error;
    throw new IntakeError(400, "The submission could not be read.");
  }
  let parsed: unknown;
  try { parsed = JSON.parse(raw); } catch { throw new IntakeError(400, "The submission format was invalid."); }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new IntakeError(400, "The submission format was invalid.");
  }
  return parsed as Record<string, unknown>;
}

function field(value: unknown, label: string, max: number, required = false) {
  if (value == null && !required) return null;
  if (typeof value !== "string") throw new IntakeError(400, "Invalid " + label + ".");
  const result = value.trim();
  if (result.length > max || (required && !result) || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(result)) {
    throw new IntakeError(400, "Invalid " + label + ".");
  }
  return result || null;
}

function articleUrl(value: unknown) {
  const raw = field(value, "CTG page link", 600, true)!;
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:" || !["celebratethegame.org", "www.celebratethegame.org"].includes(u.hostname) ||
        u.username || u.password || u.port ||
        !/^\/(schools|experiences|rivalries|conferences|about)(\/|$)/.test(u.pathname)) {
      throw new Error("Not a CTG article");
    }
    u.hash = "";
    return u.toString();
  } catch { throw new IntakeError(400, "Please provide a link to a CTG article."); }
}

export function validateTextContribution(raw: Record<string, unknown>) {
  if (raw.kind === "photo" || raw.photo || raw.file) {
    throw new IntakeError(403, "Photographs aren't being accepted yet.");
  }
  if (raw.kind !== "story" && raw.kind !== "correction") {
    throw new IntakeError(400, "Please choose a contribution type.");
  }
  if (raw.mission_attested !== true) {
    throw new IntakeError(400, "Please agree to CTG's truthful and respectful contributor promise.");
  }
  if (raw.website_url) {
    throw new IntakeError(400, "Unable to accept this contribution.");
  }
  const school_name = field(raw.school_name, "school", 160, true)!;
  if (school_name.length < 2) throw new IntakeError(400, "Please tell us which school.");
  const description = field(raw.description, "story", 6000, true)!;
  if (description.length < 5) throw new IntakeError(400, "Please add a little more detail.");
  const photoFollowUp = raw.kind === "story" && raw.photo_follow_up === true;
  const evidenceNotes = field(raw.evidence_notes, "sources", photoFollowUp ? 3880 : 4000);
  const linkCount = ((description + " " + (evidenceNotes || "")).match(/https?:\/\//gi) || []).length;
  if (linkCount > 5) throw new IntakeError(400, "Please include no more than five links per contribution.");
  const email = field(raw.contributor_email, "email", 254);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new IntakeError(400, "Please enter a valid email.");
  }
  const updates = raw.email_updates_opt_in === true;
  if (photoFollowUp && !email) throw new IntakeError(400, "Please add an email for photo follow-up.");
  if (updates && !email) throw new IntakeError(400, "Please add an email if we may contact you.");
  const role = field(raw.contributor_role, "school connection", 30);
  if (role && !["fan", "alumnus", "student", "university_representative", "photographer", "other"].includes(role)) {
    throw new IntakeError(400, "Please select a valid school connection.");
  }
  const kind = raw.kind;
  return {
    kind,
    school_name,
    title: field(raw.title, "title", 180),
    description,
    evidence_notes: photoFollowUp
      ? ["Photo follow-up requested. Contributor agreed to email contact about photos.", evidenceNotes]
          .filter(Boolean).join("\n\n")
      : evidenceNotes,
    proposed_correction_url: kind === "correction" ? articleUrl(raw.proposed_correction_url) : null,
    contributor_role: role,
    contributor_name: field(raw.contributor_name, "name", 160),
    contributor_email: email,
    email_updates_opt_in: updates,
  };
}

export function contributionDb(config: Config) {
  return createClient(config.dbUrl, config.secret, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function newStatusToken() {
  const token = randomBytes(32).toString("base64url");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  return { token, tokenHash };
}
export function statusHash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}
