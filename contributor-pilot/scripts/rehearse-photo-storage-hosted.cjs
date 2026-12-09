/* eslint-disable @typescript-eslint/no-require-imports -- One-off synthetic Preview build check. */
"use strict";

const { createHash, randomUUID } = require("node:crypto");
const { createClient } = require("@supabase/supabase-js");

const BRANCH = "work/ctg-photo-hosted-rehearsal-2026-12-09";
const DEVELOPMENT_URL = "https://wkgyajmdxygnbfwxdgrz.supabase.co";
const QUARANTINE = "ctg-fan-photo-quarantine";
const PREVIEWS = "ctg-fan-photo-safe-previews";
// Generated solid-color RGB PNG, eight pixels square.
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAFElEQVR4nGM0SslmwAaYsIoOWgkAzZUBEdYmlvYAAAAASUVORK5CYII=", "base64");
const digest = (value) => createHash("sha256").update(value).digest("hex");

async function rehearse() {
  const env = process.env;
  if (env.VERCEL_ENV !== "preview" || env.VERCEL_GIT_COMMIT_REF !== BRANCH ||
      env.CTG_PHOTO_UPLOADS_ENABLED === "1" || env.CTG_PHOTO_LAUNCH_READY === "1" ||
      env.CTG_CONTRIBUTOR_PHOTOS_ENABLED === "1" || env.NEXT_PUBLIC_CTG_PILOT_PHOTOS === "1") {
    throw new Error("Synthetic Storage check requires the exact protected Preview branch with intake disabled.");
  }
  const key = env.CTG_CONTRIBUTOR_DEV_SERVICE_ROLE_KEY;
  if (!key) throw new Error("The existing development Preview Storage credential is unavailable.");
  const db = createClient(DEVELOPMENT_URL, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(12000) }) },
  });
  async function assertPaused() {
    const { data, error } = await db.from("ctg_photo_launch_settings")
      .select("paused").eq("id", 1).single();
    if (error || data?.paused !== true) throw new Error("Development intake pause could not be verified.");
  }
  await assertPaused();
  for (const name of [QUARANTINE, PREVIEWS]) {
    const { data, error } = await db.storage.getBucket(name);
    if (error || data?.id !== name || data.public !== false) {
      throw new Error("Both development photo buckets must be private.");
    }
  }
  const bucket = db.storage.from(QUARANTINE);
  const path = `hosted-rehearsal/${randomUUID()}.png`;
  const grant = await bucket.createSignedUploadUrl(path, { upsert: false });
  if (grant.error || !grant.data?.signedUrl || !grant.data.token || grant.data.path !== path) {
    throw new Error("Development Storage did not issue the synthetic-only upload grant.");
  }
  const signedUrl = new URL(grant.data.signedUrl);
  if (signedUrl.origin !== DEVELOPMENT_URL || signedUrl.pathname !== `/storage/v1/object/upload/sign/${QUARANTINE}/${path}`) {
    throw new Error("Development Storage returned an unexpected upload destination.");
  }
  const put = () => fetch(signedUrl, {
    method: "PUT", headers: { "Content-Type": "image/png" }, body: PNG,
    credentials: "omit", redirect: "error", signal: AbortSignal.timeout(12000),
  });
  try {
    const uploaded = await put();
    if (!uploaded.ok) throw new Error(`Signed synthetic PUT returned ${uploaded.status}.`);
    const overwrite = await put();
    if (![400, 409].includes(overwrite.status)) {
      throw new Error(`Signed upload reuse returned unexpected status ${overwrite.status}.`);
    }
    const { data, error } = await bucket.download(path);
    if (error || !data || digest(Buffer.from(await data.arrayBuffer())) !== digest(PNG)) {
      throw new Error("Development Storage readback did not match the generated image.");
    }
    console.log("PASS: hosted raw signed PUT, duplicate protection and generated PNG readback.");
  } finally {
    const removal = await bucket.remove([path]);
    const result = await bucket.list("hosted-rehearsal", { search: path.split("/")[1], limit: 1 });
    if (removal.error || result.error || !Array.isArray(result.data) || result.data.length !== 0) {
      throw new Error(`Synthetic cleanup needs inspection at ${path}.`);
    }
    console.log("PASS: hosted synthetic quarantine object removed and confirmed missing.");
  }
  await assertPaused();
}

rehearse().catch((error) => {
  console.error(error instanceof Error ? error.message : "Hosted synthetic rehearsal failed.");
  process.exitCode = 1;
});
