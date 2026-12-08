/* eslint-disable @typescript-eslint/no-require-imports */
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { pathToFileURL } = require("node:url");

const load = import(pathToFileURL(join(__dirname, "../lib/pledge/proxy-boundary.mjs")).href);

const headers = (overrides = {}) => new Headers({
  host: "celebratethegame.org",
  origin: "https://celebratethegame.org",
  "x-forwarded-proto": "https",
  "x-forwarded-for": "198.51.100.11",
  "x-vercel-forwarded-for": "198.51.100.11",
  ...overrides,
});

test("Vercel boundary accepts only one valid, securely forwarded IP", async () => {
  const { verifiedVercelClientIp } = await load;
  assert.equal(verifiedVercelClientIp(headers()), "198.51.100.11");
  assert.equal(verifiedVercelClientIp(headers({ "x-vercel-forwarded-for": "2001:db8::1" })), "2001:db8::1");
  for (const invalid of ["", "bad-value", "198.51.100.11, 198.51.100.12", "198.51.100.11 198.51.100.12", "x".repeat(46)]) {
    assert.equal(verifiedVercelClientIp(headers({ "x-vercel-forwarded-for": invalid })), null);
  }
  // The WHATWG Headers class trims outer whitespace at construction; verify
  // the validator itself still refuses a raw, unnormalized value.
  const raw = headers();
  assert.equal(verifiedVercelClientIp({
    get: name => name === "x-vercel-forwarded-for" ? " 198.51.100.11" : raw.get(name),
  }), null);
  assert.equal(verifiedVercelClientIp(headers({ "x-forwarded-proto": "http" })), null);
  assert.equal(verifiedVercelClientIp(headers({ "x-forwarded-proto": "https, http" })), null);
  const noVercel = headers();
  noVercel.delete("x-vercel-forwarded-for");
  assert.equal(verifiedVercelClientIp(noVercel), null, "No fallback to user-supplied forwarded-for");
});

test("diagnostic emits booleans only, without client addresses or any secret", async () => {
  const { inspectPledgeProxyBoundary, FORGED_PROBE_IP } = await load;
  const result = inspectPledgeProxyBoundary(headers(), "https:");
  assert.deepEqual(result, {
    httpsUrl: true,
    httpsForwarded: true,
    singleValidVercelIp: true,
    standardForwardedIpMatches: true,
    canonicalHost: true,
    sameOrigin: true,
    forgedProbeIpSeen: false,
  });
  assert.ok(Object.values(result).every(v => typeof v === "boolean"));
  const serialized = JSON.stringify(result);
  assert.doesNotMatch(serialized, /198\.51\.100|203\.0\.113|cookie|receipt|hash|clientIp|password/i);
  const forged = inspectPledgeProxyBoundary(headers({
    "x-forwarded-for": FORGED_PROBE_IP,
    "x-vercel-forwarded-for": FORGED_PROBE_IP,
  }), "https:");
  assert.equal(forged.forgedProbeIpSeen, true);
  const inconsistent = inspectPledgeProxyBoundary(headers({ "x-forwarded-for": "198.51.100.20" }), "https:");
  assert.equal(inconsistent.standardForwardedIpMatches, false);
});

test("diagnostic expires automatically and never runs after production pledge enablement", async () => {
  const { pledgeProxyDiagnosticEnabled } = await load;
  const valid = {
    VERCEL: "1",
    VERCEL_ENV: "preview",
    CTG_PLEDGE_PROXY_DIAGNOSTIC_ENABLED: "1",
    CTG_PLEDGE_PROXY_DIAGNOSTIC_UNTIL: String(Date.now() + 30 * 60 * 1000),
  };
  assert.equal(pledgeProxyDiagnosticEnabled(valid), true);
  assert.equal(pledgeProxyDiagnosticEnabled({ ...valid, VERCEL_ENV: "production", CTG_PLEDGE_PROD_ENABLED: "0" }), true);
  for (const env of [
    {},
    { ...valid, CTG_PLEDGE_PROXY_DIAGNOSTIC_ENABLED: undefined },
    { ...valid, VERCEL: "0" },
    { ...valid, VERCEL_ENV: "development" },
    { ...valid, CTG_PLEDGE_PROD_ENABLED: "1" },
    { ...valid, CTG_PLEDGE_PROXY_DIAGNOSTIC_UNTIL: undefined },
    { ...valid, CTG_PLEDGE_PROXY_DIAGNOSTIC_UNTIL: String(Date.now() - 1000) },
    { ...valid, CTG_PLEDGE_PROXY_DIAGNOSTIC_UNTIL: String(Date.now() + 2 * 60 * 60 * 1000) },
  ]) {
    assert.equal(pledgeProxyDiagnosticEnabled(env), false);
  }
});

test("the canary is only a diagnostic and cannot connect to Supabase or record", () => {
  const route = readFileSync(join(__dirname, "../app/api/pledge/proxy-diagnostic/route.ts"), "utf8");
  assert.match(route, /pledgeProxyDiagnosticEnabled\(process\.env\)/);
  assert.match(route, /inspectPledgeProxyBoundary/);
  assert.match(route, /status: 404/);
  assert.match(route, /no-store/);
  assert.doesNotMatch(route, /supabase|\.rpc\(|createClient|set-cookie|hashReceipt|productionPledgeDb|record_prod|write_prod/i);
});
