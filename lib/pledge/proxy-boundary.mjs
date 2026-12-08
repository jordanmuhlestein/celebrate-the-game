import { isIP } from "node:net";

/**
 * Header-only Vercel trust-boundary checks.
 * The diagnostic returns only booleans; the internal validator returns an IP
 * transiently to server-only code for rate-limit HMAC derivation. No raw IP
 * is included in a diagnostic response. The live front-door overwrite behavior must
 * still be demonstrated before CTG_PLEDGE_PROD_PROXY_VERIFIED is enabled.
 */
export const FORGED_PROBE_IP = "203.0.113.253"; // RFC 5737 TEST-NET-3, never a normal visitor.

function singleIp(value) {
  return typeof value === "string"
    && value.length > 0
    && value.length <= 45
    && value === value.trim()
    && isIP(value) !== 0;
}

/** @param {Headers} headers */
export function verifiedVercelClientIp(headers) {
  if (headers.get("x-forwarded-proto") !== "https") return null;
  const candidate = headers.get("x-vercel-forwarded-for");
  return singleIp(candidate) ? candidate : null;
}

/**
 * Diagnostic booleans only; no IPs, headers, cookies, receipts, HMAC hashes,
 * request fingerprints, or database values are returned or logged.
 * @param {Headers} headers
 * @param {string} requestProtocol
 */
export function inspectPledgeProxyBoundary(headers, requestProtocol) {
  const clientIp = verifiedVercelClientIp(headers);
  const forwarded = headers.get("x-forwarded-for");
  const vercel = headers.get("x-vercel-forwarded-for");
  const host = headers.get("host");
  const origin = headers.get("origin");
  return {
    httpsUrl: requestProtocol === "https:",
    httpsForwarded: headers.get("x-forwarded-proto") === "https",
    singleValidVercelIp: clientIp !== null,
    standardForwardedIpMatches: clientIp !== null && forwarded === clientIp,
    canonicalHost: host === "celebratethegame.org",
    sameOrigin: origin === "https://celebratethegame.org" && host === "celebratethegame.org",
    forgedProbeIpSeen: forwarded === FORGED_PROBE_IP || vercel === FORGED_PROBE_IP,
  };
}

/**
 * Allows a short-lived, read-only diagnostic on a Vercel preview or on an
 * unlaunched production build. No diagnostic once pledge recording is live.
 * @param {Record<string, string | undefined>} env
 */
export function pledgeProxyDiagnosticEnabled(env) {
  const expiry = env.CTG_PLEDGE_PROXY_DIAGNOSTIC_UNTIL ?? "";
  // Expire automatically, even if an old preview deployment remains accessible.
  // Allow at most one hour to guard against accidentally long-lived diagnostics.
  if (!/^[1-9][0-9]{12}$/.test(expiry)) return false;
  const remainingMs = Number(expiry) - Date.now();
  return remainingMs > 0 && remainingMs <= 60 * 60 * 1000
    && env.CTG_PLEDGE_PROXY_DIAGNOSTIC_ENABLED === "1"
    && env.VERCEL === "1"
    && (env.VERCEL_ENV === "preview" || env.VERCEL_ENV === "production")
    && env.CTG_PLEDGE_PROD_ENABLED !== "1";
}
