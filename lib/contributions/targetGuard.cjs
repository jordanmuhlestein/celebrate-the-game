"use strict";
/**
 * Server-side contributor-backend target guard. Import and call it BEFORE
 * creating any privileged client or attempting a database/storage write.
 * This is not a credential loader and it deliberately returns no secrets.
 */
const PRODUCTION_REF = "uvyojkqnuaxxellhomsp";
const DEVELOPMENT_REF = "wkgyajmdxygnbfwxdgrz";

function assertContributorBackendTarget(env) {
  if (!env || typeof env !== "object") throw new Error("Contributor environment not supplied");
  if (env.CTG_CONTRIBUTOR_WRITES_ENABLED !== "1") {
    throw new Error("Contributor writes are disabled by default");
  }
  if (env.CTG_PREVIEW_FIXTURES === "1" || env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1" ||
      (env.VERCEL_ENV === "preview" && env.CTG_CONTRIBUTOR_ALLOW_ISOLATED_PREVIEW !== "1")) {
    throw new Error("Contributor writes are blocked in read-only fixture or unapproved Vercel Preview");
  }
  const target = env.CTG_CONTRIBUTOR_TARGET;
  const ref = env.CTG_CONTRIBUTOR_PROJECT_REF;
  if (!["development", "production"].includes(target) ||
      typeof ref !== "string" || !/^[a-z0-9]{20}$/.test(ref)) {
    throw new Error("Contributor target and project reference must be explicit");
  }
  const rawUrl = env.CTG_CONTRIBUTOR_SUPABASE_URL;
  if (typeof rawUrl !== "string") throw new Error("Contributor Supabase URL must be explicit");
  let url;
  try { url = new URL(rawUrl); } catch { throw new Error("Invalid contributor database URL"); }
  if (url.href !== `https://${ref}.supabase.co/` || url.username || url.password ||
      url.pathname !== "/" || url.search || url.hash || url.port) {
    throw new Error("Contributor database URL does not match the approved project");
  }
  if (target === "development") {
    if (ref !== DEVELOPMENT_REF || env.VERCEL_ENV === "production") {
      throw new Error("Development writes may target only the isolated CTG development project");
    }
  } else if (
    ref !== PRODUCTION_REF ||
    env.VERCEL_ENV !== "production" ||
    env.CTG_CONTRIBUTOR_PRODUCTION_APPROVED !== "1"
  ) {
    throw new Error("Production contributor writes require a separately approved release");
  }
  return Object.freeze({ target, projectRef: ref });
}

module.exports = { assertContributorBackendTarget, PRODUCTION_REF, DEVELOPMENT_REF };
