/* eslint-disable @typescript-eslint/no-require-imports -- Staging build probe. */
"use strict";

const { createHash, createHmac } = require("node:crypto");
const { createClient } = require("@supabase/supabase-js");
const branch = "work/ctg-photo-hosted-rehearsal-2026-12-09";
const origin = "https://ctg-contributor-pilot-git-work-ctg-photo-hos-205925-jordan-dec4.vercel.app";
const run = "ctg-photo-staging-email-2026-12-09-single-send";
const sha = (value) => createHash("sha256").update(value).digest("hex");

async function sendOnce() {
  const p = process.env;
  if (p.VERCEL_ENV !== "preview" || p.VERCEL_GIT_COMMIT_REF !== branch ||
      p.CTG_PHOTO_UPLOADS_ENABLED === "1" || p.CTG_PHOTO_LAUNCH_READY === "1" ||
      p.CTG_CONTRIBUTOR_PHOTOS_ENABLED === "1" || p.NEXT_PUBLIC_CTG_PILOT_PHOTOS === "1") {
    throw new Error("Email rehearsal is restricted to the exact paused Preview branch.");
  }
  const key = p.CTG_EDITOR_RESEND_API_KEY;
  const service = p.CTG_CONTRIBUTOR_DEV_SERVICE_ROLE_KEY;
  if (!key?.startsWith("re_") || !service) throw new Error("Staging credentials are unavailable.");
  const db = createClient("https://wkgyajmdxygnbfwxdgrz.supabase.co", service, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(10000) }) },
  });
  const { data: settings, error: settingsError } = await db.from("ctg_photo_launch_settings").select("paused").eq("id", 1).single();
  if (settingsError || settings?.paused !== true) throw new Error("Development photo intake is not confirmed paused.");
  // One deterministic fixture per authorized run. A rebuild cannot issue a new challenge.
  const code = createHmac("sha256", service).update(run).digest("base64url");
  const { data: challenge, error: challengeError } = await db.rpc("ctg_photo_email_issue", {
    p_email_digest: sha(run + ":fixture-email"),
    p_visitor_digest: sha(run + ":fixture-visitor"),
    p_token_digest: sha(code),
  });
  if (challengeError || !challenge) {
    const { data: previous, error: lookupError } = await db.from("ctg_photo_email_challenges")
      .select("id").eq("token_digest", sha(code)).maybeSingle();
    if (lookupError || !previous) throw new Error("A staging-only email challenge could not be issued.");
    console.log("Staging verification challenge already exists; email send skipped.");
    return;
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST", redirect: "error", signal: AbortSignal.timeout(10000),
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json", "Idempotency-Key": run },
    body: JSON.stringify({
      from: "Celebrate The Game <cheers@mail.celebratethegame.org>",
      to: ["jordan@celebratethegame.org"],
      subject: "Celebrate The Game staging verification",
      text: "This is the approved private staging rehearsal. No photo was submitted.\n\nOpen " +
        origin + "/rehearsal/verify-email and paste this one-time code within 20 minutes:\n\n" + code,
    }),
  });
  if (!response.ok) throw new Error("Resend did not accept the staging message (HTTP " + response.status + ").");
  const result = await response.json();
  if (typeof result.id !== "string") throw new Error("Resend acceptance could not be confirmed.");
  console.log("PASS: Resend accepted the one approved staging verification email.");
}

sendOnce().catch((error) => {
  console.error(error instanceof Error ? error.message : "Staging verification email failed.");
  process.exitCode = 1;
});
