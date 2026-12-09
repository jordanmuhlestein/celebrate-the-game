import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const origin = "https://ctg-contributor-pilot-git-work-ctg-photo-hos-205925-jordan-dec4.vercel.app";
const run = "ctg-photo-staging-email-2026-12-09-single-send";
const headers = {
  "Cache-Control": "private, no-store",
  "Content-Type": "text/html; charset=utf-8",
  "Content-Security-Policy": "default-src 'none'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
  // Preserve the Origin header on a same-origin browser form POST.
  "Referrer-Policy": "same-origin",
  "X-Content-Type-Options": "nosniff",
};
const page = (body: string, status = 200) => new Response(
  '<!doctype html><html lang="en"><meta charset="utf-8"><title>CTG staging verification</title><h1>CTG staging verification</h1>' + body,
  { status, headers },
);
const unavailable = () => page("<p>This staging check is unavailable.</p>", 404);
const sha = (value: string) => createHash("sha256").update(value).digest("hex");
function stagingKey(req: Request) {
  const p = process.env;
  if (new URL(req.url).origin !== origin || p.VERCEL_ENV !== "preview" ||
      p.VERCEL_GIT_COMMIT_REF !== "work/ctg-photo-hosted-rehearsal-2026-12-09" ||
      p.CTG_PHOTO_UPLOADS_ENABLED === "1" || p.CTG_PHOTO_LAUNCH_READY === "1" ||
      p.CTG_CONTRIBUTOR_PHOTOS_ENABLED === "1" || p.NEXT_PUBLIC_CTG_PILOT_PHOTOS === "1") return null;
  return p.CTG_CONTRIBUTOR_DEV_SERVICE_ROLE_KEY || null;
}

export function GET(req: Request) {
  if (!stagingKey(req)) return unavailable();
  return page('<form method="post"><label>One-time staging code <input name="code" maxlength="43" required autocomplete="one-time-code"></label> <button>Verify</button></form>');
}

export async function POST(req: Request) {
  const key = stagingKey(req);
  if (!key || req.headers.get("origin") !== origin) return unavailable();
  const size = Number(req.headers.get("content-length"));
  if (!Number.isSafeInteger(size) || size < 1 || size > 160 ||
      !req.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) {
    return page("<p>Enter the one-time code from the staging email.</p>", 400);
  }
  const code = new URLSearchParams(await req.text()).get("code")?.trim() || "";
  const expected = createHmac("sha256", key).update(run).digest("base64url");
  if (!/^[A-Za-z0-9_-]{43}$/.test(code) ||
      !timingSafeEqual(Buffer.from(code), Buffer.from(expected))) {
    return page("<p>This staging code is invalid.</p>", 400);
  }
  const db = createClient("https://wkgyajmdxygnbfwxdgrz.supabase.co", key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: settings, error: settingsError } = await db.from("ctg_photo_launch_settings").select("paused").eq("id", 1).single();
  if (settingsError || settings?.paused !== true) return unavailable();
  const session = randomBytes(32).toString("hex");
  const { data: consumed, error } = await db.rpc("ctg_photo_email_consume", {
    p_token_digest: sha(code), p_session_digest: sha(session),
  });
  if (error) return page("<p>Verification is temporarily unavailable.</p>", 503);
  if (consumed !== true) return page("<p>This staging code has expired or was already used.</p>", 410);
  // The generated session is never issued to the browser and cannot authorize an upload.
  return page("<p>Email verified for the staging rehearsal. Public photo intake is paused.</p>");
}
