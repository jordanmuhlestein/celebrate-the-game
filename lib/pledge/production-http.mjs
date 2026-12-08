/**
 * Proposed production HTTP handlers — REVIEW/STAGING ONLY.
 *
 * Staged behind production-write.ts and independent production enable/proxy
 * verification switches; live production recording remains disabled.
 * The caller MUST supply an authenticated server-side DB adapter and a
 * transport-derived trustedClientId. Never obtain trustedClientId from
 * visitor-controlled forwarded headers or form content.
 *
 * Web-standard Request/Response permit HTTP simulations without Supabase keys.
 */
import { createHmac, randomBytes } from "node:crypto";
import {
  productionPledgeConfigured,
  productionPledgeOriginAllowed,
} from "./production-policy.mjs";

const COOKIE = "ctg_pledge_receipt";
const RECEIPT_RE = /^[a-f0-9]{64}$/;
const SLUG_RE = /^[a-z0-9][-a-z0-9()]{0,127}$/;
const RESPONSE_HEADERS = {
  "Cache-Control": "private, no-store",
  "Content-Type": "application/json; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
};

function reply(status, value, extraHeaders = {}) {
  return new Response(JSON.stringify(value), {
    status,
    headers: { ...RESPONSE_HEADERS, ...extraHeaders },
  });
}

function hmac(secret, value) {
  return createHmac("sha256", secret).update(value).digest("hex");
}

function validCount(value) {
  if (typeof value !== "number" && typeof value !== "string") return null;
  if (typeof value === "string" && !/^(0|[1-9][0-9]*)$/.test(value)) return null;
  const number = Number(value);
  return Number.isSafeInteger(number) && number >= 0 ? number : null;
}

function readReceipt(request) {
  const cookie = request.headers.get("cookie") ?? "";
  const pair = cookie.split(";").map(part => part.trim())
    .find(part => part.startsWith(COOKIE + "="));
  const receipt = pair?.slice(COOKIE.length + 1);
  return receipt && RECEIPT_RE.test(receipt) ? receipt : null;
}

async function boundedBody(request, limit) {
  const declared = request.headers.get("content-length");
  if (declared !== null && /^[0-9]+$/.test(declared) && Number(declared) > limit) {
    return { tooLarge: true };
  }
  const reader = request.body?.getReader();
  if (!reader) return { text: "" };
  let size = 0;
  const chunks = [];
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        await reader.cancel();
        return { tooLarge: true };
      }
      chunks.push(value);
    }
  } catch {
    return { invalid: true };
  } finally {
    try { reader.releaseLock(); } catch { /* already released */ }
  }
  return { text: Buffer.concat(chunks).toString("utf8") };
}

/**
 * @param {Request} request
 * @param {{
 *  env: Record<string, string | undefined>,
 *  db: { rpc: (name: string, args?: Record<string, unknown>) => Promise<{data: unknown, error: unknown}> },
 *  trustedClientId?: string,
 *  now?: () => number,
 * }} context
 * @returns {Promise<Response>}
 */
export async function handleProductionPledgeHttp(request, context) {
  const { env, db, trustedClientId, now = Date.now } = context;
  const url = new URL(request.url);
  const path = url.pathname;
  if (!["/api/pledge", "/api/pledge/teams", "/api/pledge/withdraw", "/api/pledge/status"].includes(path)) {
    return reply(404, { error: "Not found" });
  }

  // Routes only delegate here when independent production launch gates pass.
  // Recheck all sensitive settings before privileged RPC calls.
  if (!productionPledgeConfigured(env)) {
    return reply(503, { error: "Pledge recording is not available" });
  }
  if (path === "/api/pledge" && request.method === "GET") {
    try {
      const { data, error } = await db.rpc("ctg_pledge_count_prod");
      const count = validCount(data);
      if (error || count === null) throw new Error("Count unavailable");
      return reply(200, { count, label: "Online pledges recorded" });
    } catch {
      return reply(503, { error: "Count unavailable" });
    }
  }
  if (path === "/api/pledge/status") {
    if (request.method !== "GET") {
      return reply(405, { error: "Method not allowed" }, { Allow: "GET" });
    }
    // A private same-origin, HttpOnly-cookie lookup; never accept an arbitrary
    // receipt in query params or request content.
    const canonical = new URL(env.CTG_PLEDGE_PROD_CANONICAL_ORIGIN);
    if (url.protocol !== "https:" || url.host !== canonical.host ||
        request.headers.get("host") !== canonical.host) {
      return reply(403, { error: "Host not allowed" });
    }
    const existing = readReceipt(request);
    if (!existing) return reply(200, { pledged: false });
    try {
      const { data, error } = await db.rpc("ctg_pledge_receipt_status_prod", {
        p_receipt_hash: hmac(env.CTG_PLEDGE_PROD_HASH_SECRET, "receipt:" + existing),
      });
      if (error || typeof data !== "boolean") throw new Error("Status unavailable");
      return reply(200, { pledged: data });
    } catch {
      return reply(503, { error: "Unable to verify pledge status" });
    }
  }
  if (request.method !== "POST") {
    return reply(405, { error: "Method not allowed" }, { Allow: path === "/api/pledge" ? "GET, POST" : "POST" });
  }
  if (!productionPledgeOriginAllowed(env, {
    origin: request.headers.get("origin"),
    host: request.headers.get("host"),
    protocol: url.protocol,
  })) {
    return reply(403, { error: "Origin not allowed" });
  }

  // Only accept an identity from a verified transport/hosting adapter.
  if (path === "/api/pledge" && (!trustedClientId || trustedClientId.length > 256)) {
    return reply(503, { error: "Pledge recording unavailable" });
  }

  const media = request.headers.get("content-type") ?? "";
  if (media && !/^application\/json(?:\s*;|$)/i.test(media)) {
    return reply(415, { error: "Unsupported content type" });
  }
  const limit = path === "/api/pledge/teams" ? 4096 : 1024;
  const body = await boundedBody(request, limit);
  if (body.tooLarge) return reply(413, { error: "Request too large" });
  if (body.invalid) return reply(400, { error: "Invalid request" });

  if (path === "/api/pledge") {
    if (body.text?.trim() && body.text.trim() !== "{}") {
      return reply(400, { error: "Unexpected pledge payload" });
    }
    const existing = readReceipt(request);
    const receipt = existing ?? randomBytes(32).toString("hex");
    const receiptHash = hmac(env.CTG_PLEDGE_PROD_HASH_SECRET, "receipt:" + receipt);
    const bucket = Math.floor(now() / 3_600_000);
    const rateHash = hmac(env.CTG_PLEDGE_PROD_HASH_SECRET, "hour:" + bucket + ":source:" + trustedClientId);
    try {
      const { data, error } = await db.rpc("ctg_pledge_record_prod", {
        p_receipt_hash: receiptHash, p_rate_hash: rateHash,
      });
      if (error) throw new Error("Recording failed");
      if (data?.status === "rate_limited") {
        return reply(429, { error: "Too many pledges from this connection. Please try again later." });
      }
      const count = validCount(data?.count);
      if (!["recorded", "already_recorded"].includes(data?.status) || count === null) {
        throw new Error("Unexpected result");
      }
      const headers = {};
      if (!existing) {
        headers["Set-Cookie"] =
          COOKIE + "=" + receipt + "; Path=/; Max-Age=15552000; HttpOnly; Secure; SameSite=Lax";
      }
      return reply(200, { status: data.status, count }, headers);
    } catch {
      return reply(503, { error: "Unable to record pledge" });
    }
  }

  if (path === "/api/pledge/withdraw") {
    if (body.text?.trim() && body.text.trim() !== "{}") {
      return reply(400, { error: "Unexpected withdrawal payload" });
    }
    const receipt = readReceipt(request);
    if (!receipt) return reply(401, { error: "No pledge receipt on this browser" });
    try {
      const { data, error } = await db.rpc("ctg_pledge_withdraw_prod", {
        p_receipt_hash: hmac(env.CTG_PLEDGE_PROD_HASH_SECRET, "receipt:" + receipt),
      });
      const count = validCount(data?.count);
      if (error || typeof data?.withdrawn !== "boolean" || count === null) {
        throw new Error("Unexpected withdrawal result");
      }
      // No name or email needed. Invalidate the browser's receipt whether
      // a matching record existed or it was already withdrawn.
      const clear = COOKIE + "=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax";
      return reply(200, { withdrawn: data.withdrawn, count }, { "Set-Cookie": clear });
    } catch {
      // On backend failure, keep the receipt so the fan can try again.
      return reply(503, { error: "Unable to withdraw pledge. Please try again." });
    }
  }

  // No local fixture/snapshot lookup is used for production writes.
  // Production SQL checks live public.schools in its transaction.
  const receipt = readReceipt(request);
  if (!receipt) return reply(401, { error: "Pledge receipt missing" });
  let parsed;
  try { parsed = JSON.parse(body.text || ""); }
  catch { return reply(400, { error: "Invalid JSON" }); }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) ||
      Object.keys(parsed).length !== 1 || !Object.hasOwn(parsed, "slugs") ||
      !Array.isArray(parsed.slugs) || parsed.slugs.length > 12 ||
      parsed.slugs.some(s => typeof s !== "string" || !SLUG_RE.test(s))) {
    return reply(400, { error: "Invalid school selection" });
  }
  const unique = [...new Set(parsed.slugs)];
  try {
    const { data, error } = await db.rpc("ctg_pledge_set_teams_prod", {
      p_receipt_hash: hmac(env.CTG_PLEDGE_PROD_HASH_SECRET, "receipt:" + receipt),
      p_slugs: unique,
    });
    if (error || data?.saved !== true || validCount(data?.teams) === null) {
      throw new Error("Saving failed");
    }
    return reply(200, { saved: true, teams: validCount(data.teams) });
  } catch {
    return reply(503, { error: "Could not save favorite teams" });
  }
}
