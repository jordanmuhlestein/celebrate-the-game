/**
 * Proposed production HTTP handlers — REVIEW/STAGING ONLY.
 *
 * NOT imported by app/api/pledge/route.ts or its teams route.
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
import { normalizePledgeDisplayName } from "./name-policy.mjs";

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
  const path = new URL(request.url).pathname;
  if (path !== "/api/pledge" && path !== "/api/pledge/teams" && path !== "/api/pledge/name") {
    return reply(404, { error: "Not found" });
  }

  // The public Next.js pledge routes do not import this module.
  // Any future caller must satisfy all of these configuration requirements.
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
  if (request.method !== "POST") {
    return reply(405, { error: "Method not allowed" }, { Allow: path === "/api/pledge" ? "GET, POST" : "POST" });
  }
  const url = new URL(request.url);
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

  // A second, entirely optional step AFTER a pledge exists. Never return
  // the name in the response or permit a public database read.
  if (path === "/api/pledge/name") {
    const receipt = readReceipt(request);
    if (!receipt) return reply(401, { error: "Pledge receipt missing" });
    let parsed;
    try { parsed = JSON.parse(body.text || ""); }
    catch { return reply(400, { error: "Invalid JSON" }); }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) ||
        Object.keys(parsed).length !== 1 || !Object.hasOwn(parsed, "displayName")) {
      return reply(400, { error: "Invalid name" });
    }
    const displayName = normalizePledgeDisplayName(parsed.displayName);
    if (displayName === null) return reply(400, { error: "Invalid name" });
    try {
      const { data, error } = await db.rpc("ctg_pledge_set_name_prod", {
        p_receipt_hash: hmac(env.CTG_PLEDGE_PROD_HASH_SECRET, "receipt:" + receipt),
        p_display_name: displayName,
      });
      if (error || data?.saved !== true ||
          typeof data.has_name !== "boolean") throw new Error("Name update failed");
      return reply(200, { saved: true, hasName: data.has_name });
    } catch {
      return reply(503, { error: "Could not update private name" });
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
