/**
 * Pure, side-effect-free production pledge policy.
 * Draft review only. No public route imports this module yet.
 *
 * Only explicitly approved canonical origins are eligible.
 * Add/change an origin only after founder/domain review.
 */
export const PRODUCTION_PLEDGE_PROJECT_URL = "https://uvyojkqnuaxxellhomsp.supabase.co";
// Verified Vercel project domain on December 7, 2026.
// The www host is NOT currently attached and must not be accepted implicitly.
export const PRODUCTION_PLEDGE_ORIGINS = Object.freeze([
  "https://celebratethegame.org",
]);

/** @param {Record<string, string | undefined>} env */
export function productionPledgeConfigured(env) {
  const key = env.CTG_PLEDGE_PROD_SERVICE_ROLE_KEY ?? "";
  const secret = env.CTG_PLEDGE_PROD_HASH_SECRET ?? "";
  const origin = env.CTG_PLEDGE_PROD_CANONICAL_ORIGIN ?? "";
  return env.VERCEL === "1"
    && env.VERCEL_ENV === "production"
    && env.CTG_PLEDGE_PROD_ENABLED === "1"
    && env.CTG_PREVIEW_FIXTURES !== "1"
    && env.NEXT_PUBLIC_CTG_FIXTURE_MODE !== "1"
    && env.CTG_PLEDGE_PROD_SUPABASE_URL === PRODUCTION_PLEDGE_PROJECT_URL
    && PRODUCTION_PLEDGE_ORIGINS.includes(origin)
    && (key.startsWith("sb_secret_") || key.startsWith("eyJ"))
    && key.length >= 33
    && secret.length >= 64;
}

/**
 * Require BOTH a browser Origin and the exact request Host.
 * Do not infer trust from user-supplied X-Forwarded-Host.
 * @param {Record<string, string | undefined>} env
 * @param {{origin: string | null, host: string | null, protocol: string}} request
 */
export function productionPledgeOriginAllowed(env, request) {
  if (!productionPledgeConfigured(env)) return false;
  const origin = env.CTG_PLEDGE_PROD_CANONICAL_ORIGIN;
  const canonicalHost = new URL(origin).host;
  return request.protocol === "https:"
    && request.origin === origin
    && request.host === canonicalHost;
}
