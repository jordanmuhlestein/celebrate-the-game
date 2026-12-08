/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Real HTTP requests to an in-memory simulated production pledge adapter.
 * No production or development Supabase credentials, schemas, network writes,
 * or deployed Next.js routes are used. The localhost test harness simulates a
 * trusted HTTPS reverse proxy; it is NOT an actual Vercel security test.
 */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("node:http");
const { once } = require("node:events");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const modulePromise = import(pathToFileURL(
  path.resolve(__dirname, "../lib/pledge/production-http.mjs"),
).href);

function enabledEnv() {
  return {
    VERCEL: "1",
    VERCEL_ENV: "production",
    CTG_PLEDGE_PROD_ENABLED: "1",
    CTG_PLEDGE_PROD_SUPABASE_URL: "https://uvyojkqnuaxxellhomsp.supabase.co",
    CTG_PLEDGE_PROD_CANONICAL_ORIGIN: "https://celebratethegame.org",
    CTG_PLEDGE_PROD_SERVICE_ROLE_KEY: "sb_secret_" + "x".repeat(40),
    CTG_PLEDGE_PROD_HASH_SECRET: "h".repeat(64),
  };
}

function fakeDatabase() {
  const receipts = new Set();
  const windows = new Map();
  const favorites = new Map();
  const schools = new Set([
    "duke", "utah", "boise-state", "notre-dame", "wake-forest",
    "miami-(ohio)", "san-jose-state-", "nevada---las-vegas",
  ]);
  const calls = [];
  return {
    receipts, windows, favorites, schools, calls,
    async rpc(name, args = {}) {
      calls.push({ name, args });
      if (name === "ctg_pledge_count_prod") {
        return { data: receipts.size, error: null };
      }
      if (name === "ctg_pledge_receipt_status_prod") {
        return { data: receipts.has(args.p_receipt_hash), error: null };
      }
      if (name === "ctg_pledge_record_prod") {
        if (receipts.has(args.p_receipt_hash)) {
          return { data: { status: "already_recorded", count: receipts.size }, error: null };
        }
        const attempts = (windows.get(args.p_rate_hash) ?? 0) + 1;
        windows.set(args.p_rate_hash, attempts);
        if (attempts > 250) {
          return { data: { status: "rate_limited" }, error: null };
        }
        receipts.add(args.p_receipt_hash);
        return { data: { status: "recorded", count: receipts.size }, error: null };
      }
      if (name === "ctg_pledge_withdraw_prod") {
        const withdrawn = receipts.delete(args.p_receipt_hash);
        favorites.delete(args.p_receipt_hash);
        return { data: { withdrawn, count: receipts.size }, error: null };
      }
      if (name === "ctg_pledge_set_teams_prod") {
        if (!receipts.has(args.p_receipt_hash)) {
          return { data: null, error: { code: "P0001" } };
        }
        if (args.p_slugs.some(slug => !schools.has(slug))) {
          return { data: null, error: { code: "P0001" } };
        }
        favorites.set(args.p_receipt_hash, [...args.p_slugs]);
        return { data: { saved: true, teams: args.p_slugs.length }, error: null };
      }
      return { data: null, error: { code: "NOT_IMPLEMENTED" } };
    },
  };
}

async function startHarness({ env = enabledEnv(), db = fakeDatabase(), omitClientId = false } = {}) {
  const { handleProductionPledgeHttp } = await modulePromise;
  const server = createServer(async (incoming, outgoing) => {
    try {
      const chunks = [];
      for await (const part of incoming) chunks.push(part);
      const bytes = Buffer.concat(chunks);
      const headers = new Headers();
      for (const [name, value] of Object.entries(incoming.headers)) {
        if (typeof value === "string") headers.set(name, value);
      }
      // Test-only simulated HTTPS proxy: web fetch connects to localhost, but
      // our module sees the explicitly simulated canonical HTTPS request.
      headers.set("host", incoming.headers["x-test-host"] || "celebratethegame.org");
      const scheme = incoming.headers["x-test-scheme"] === "http" ? "http" : "https";
      const request = new Request(scheme + "://celebratethegame.org" + incoming.url, {
        method: incoming.method,
        headers,
        ...(bytes.length > 0 ? { body: bytes } : {}),
      });
      const response = await handleProductionPledgeHttp(request, {
        env,
        db,
        trustedClientId: omitClientId ? undefined : incoming.socket.remoteAddress,
      });
      outgoing.writeHead(response.status, Object.fromEntries(response.headers.entries()));
      outgoing.end(Buffer.from(await response.arrayBuffer()));
    } catch {
      outgoing.writeHead(500);
      outgoing.end("Harness failure");
    }
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return {
    base: "http://127.0.0.1:" + server.address().port,
    db,
    async close() {
      await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    },
  };
}

const origin = "https://celebratethegame.org";
const json = { origin, "content-type": "application/json" };
function cookieFrom(response) {
  return response.headers.get("set-cookie")?.split(";")[0] ?? "";
}

test("simulated HTTP refuses writes and counts when the production switch is off", async () => {
  const env = enabledEnv();
  env.CTG_PLEDGE_PROD_ENABLED = "0";
  const harness = await startHarness({ env });
  try {
    const count = await fetch(harness.base + "/api/pledge");
    assert.equal(count.status, 503);
    const receiptStatus = await fetch(harness.base + "/api/pledge/status");
    assert.equal(receiptStatus.status, 503);
    const post = await fetch(harness.base + "/api/pledge", { method: "POST", headers: json });
    assert.equal(post.status, 503);
    assert.equal(post.headers.get("set-cookie"), null);
    const withdraw = await fetch(harness.base + "/api/pledge/withdraw", { method: "POST", headers: json });
    assert.equal(withdraw.status, 503);
    assert.equal(harness.db.calls.length, 0);
    assert.match(count.headers.get("cache-control"), /no-store/);
  } finally { await harness.close(); }
});

test("simulated HTTP verifies Origin, Host and HTTPS before contacting database", async () => {
  const harness = await startHarness();
  try {
    const cases = [
      { origin: undefined },
      { origin: "https://evil.example" },
      { origin, "x-test-host": "evil.example" },
      { origin, "x-test-host": "www.celebratethegame.org" },
      { origin, "x-test-scheme": "http" },
    ];
    for (const headers of cases) {
      const response = await fetch(harness.base + "/api/pledge", {
        method: "POST", headers,
      });
      assert.equal(response.status, 403, JSON.stringify(headers));
      assert.equal(response.headers.get("set-cookie"), null);
    }
    assert.equal(harness.db.calls.length, 0);
  } finally { await harness.close(); }
});

test("real HTTP simulation records idempotently and validates optional teams via the DB", async () => {
  const harness = await startHarness();
  try {
    const base = harness.base;
    const before = await fetch(base + "/api/pledge");
    assert.deepEqual(await before.json(), { count: 0, label: "Online pledges recorded" });

    const recorded = await fetch(base + "/api/pledge", {
      method: "POST", headers: json, body: "{}",
    });
    assert.equal(recorded.status, 200);
    assert.deepEqual(await recorded.json(), { status: "recorded", count: 1 });
    const setCookie = recorded.headers.get("set-cookie");
    assert.match(setCookie, /^ctg_pledge_receipt=[a-f0-9]{64};/);
    for (const attribute of ["httponly", "secure", "samesite=lax", "path=/"]) {
      assert.ok(setCookie.toLowerCase().includes(attribute), "Missing " + attribute);
    }
    assert.equal(setCookie.toLowerCase().includes("domain="), false, "Receipt must be host-only");
    const cookie = cookieFrom(recorded);
    assert.equal(harness.db.calls[1].name, "ctg_pledge_record_prod");
    assert.match(harness.db.calls[1].args.p_receipt_hash, /^[a-f0-9]{64}$/);
    assert.match(harness.db.calls[1].args.p_rate_hash, /^[a-f0-9]{64}$/);

    const repeat = await fetch(base + "/api/pledge", {
      method: "POST", headers: { ...json, cookie },
    });
    assert.equal(repeat.status, 200);
    assert.deepEqual(await repeat.json(), { status: "already_recorded", count: 1 });
    assert.equal(repeat.headers.get("set-cookie"), null, "Do not reissue valid receipts");
    assert.equal(harness.db.receipts.size, 1);

    const noReceipt = await fetch(base + "/api/pledge/teams", {
      method: "POST", headers: json, body: JSON.stringify({ slugs: ["duke"] }),
    });
    assert.equal(noReceipt.status, 401);
    const invalidCookie = await fetch(base + "/api/pledge/teams", {
      method: "POST", headers: { ...json, cookie: "ctg_pledge_receipt=invalid" },
      body: JSON.stringify({ slugs: ["duke"] }),
    });
    assert.equal(invalidCookie.status, 401);

    const save = await fetch(base + "/api/pledge/teams", {
      method: "POST", headers: { ...json, cookie },
      body: JSON.stringify({ slugs: ["miami-(ohio)", "notre-dame", "san-jose-state-", "notre-dame"] }),
    });
    assert.equal(save.status, 200);
    assert.deepEqual(await save.json(), { saved: true, teams: 3 });
    const firstSaved = harness.db.calls.at(-1);
    assert.equal(firstSaved.name, "ctg_pledge_set_teams_prod");
    assert.deepEqual(firstSaved.args.p_slugs, ["miami-(ohio)", "notre-dame", "san-jose-state-"]);

    const replace = await fetch(base + "/api/pledge/teams", {
      method: "POST", headers: { ...json, cookie },
      body: JSON.stringify({ slugs: ["boise-state", "wake-forest"] }),
    });
    assert.equal(replace.status, 200);
    assert.deepEqual(await replace.json(), { saved: true, teams: 2 });

    const unknown = await fetch(base + "/api/pledge/teams", {
      method: "POST", headers: { ...json, cookie },
      body: JSON.stringify({ slugs: ["a-school-not-in-live-directory"] }),
    });
    assert.equal(unknown.status, 503, "DB must reject unknown live schools");
    assert.equal(harness.db.favorites.values().next().value.length, 2, "Failed save must preserve existing teams");

    const clear = await fetch(base + "/api/pledge/teams", {
      method: "POST", headers: { ...json, cookie },
      body: JSON.stringify({ slugs: [] }),
    });
    assert.equal(clear.status, 200);
    assert.deepEqual(await clear.json(), { saved: true, teams: 0 });
    const after = await fetch(base + "/api/pledge");
    assert.deepEqual(await after.json(), { count: 1, label: "Online pledges recorded" });
  } finally { await harness.close(); }
});

test("HTTP rejects malformed, overlarge and unexpected payloads before database writes", async () => {
  const harness = await startHarness();
  try {
    const first = await fetch(harness.base + "/api/pledge", { method: "POST", headers: json });
    assert.equal(first.status, 200);
    const cookie = cookieFrom(first);
    const originalCalls = harness.db.calls.length;
    const invalidPledge = await fetch(harness.base + "/api/pledge", {
      method: "POST", headers: json, body: JSON.stringify({ email: "unwanted@example.org" }),
    });
    assert.equal(invalidPledge.status, 400);
    const bigPledge = await fetch(harness.base + "/api/pledge", {
      method: "POST", headers: json, body: "x".repeat(2048),
    });
    assert.equal(bigPledge.status, 413);
    const unsupported = await fetch(harness.base + "/api/pledge", {
      method: "POST", headers: { origin, "content-type": "text/plain" }, body: "hello",
    });
    assert.equal(unsupported.status, 415);
    const invalidTeams = [
      "{bad",
      JSON.stringify({ slugs: [null] }),
      JSON.stringify({ slugs: ["UPPER"] }),
      JSON.stringify({ slugs: ["../bad"] }),
      JSON.stringify({ slugs: Array.from({ length: 13 }, () => "duke") }),
      JSON.stringify({ slugs: ["duke"], unexpected: true }),
      JSON.stringify({ slugs: "duke" }),
    ];
    for (const body of invalidTeams) {
      const response = await fetch(harness.base + "/api/pledge/teams", {
        method: "POST", headers: { ...json, cookie }, body,
      });
      assert.equal(response.status, 400, body);
    }
    const bigTeams = await fetch(harness.base + "/api/pledge/teams", {
      method: "POST", headers: { ...json, cookie }, body: "x".repeat(5000),
    });
    assert.equal(bigTeams.status, 413);
    assert.equal(harness.db.calls.length, originalCalls, "Invalid requests must not touch database");
    const unexpectedMethod = await fetch(harness.base + "/api/pledge", { method: "DELETE" });
    assert.equal(unexpectedMethod.status, 405);
    assert.equal((await fetch(harness.base + "/api/pledge/unknown")).status, 404);
  } finally { await harness.close(); }
});

test("HTTP rate limiting honors approved 250/hour while ignoring spoofed forwarded-for headers", async () => {
  const harness = await startHarness();
  try {
    const base = harness.base;
    const first = await fetch(base + "/api/pledge", {
      method: "POST", headers: { ...json, "x-forwarded-for": "203.0.113.1" },
    });
    assert.equal(first.status, 200);
    const bucket = [...harness.db.windows.keys()][0];
    // Seed a synthetic service-side bucket: exercise the HTTP boundary quickly
    // without issuing hundreds of real HTTP requests in every regression run.
    harness.db.windows.set(bucket, 249);
    const atLimit = await fetch(base + "/api/pledge", {
      method: "POST", headers: { ...json, "x-forwarded-for": "203.0.113.2" },
    });
    assert.equal(atLimit.status, 200);
    const limited = await fetch(base + "/api/pledge", {
      method: "POST", headers: { ...json, "x-forwarded-for": "203.0.113.3" },
    });
    assert.equal(limited.status, 429);
    assert.equal(limited.headers.get("set-cookie"), null);
    assert.equal(harness.db.receipts.size, 2);
    assert.equal(harness.db.windows.size, 1, "Client-controlled IP headers cannot bypass shared bucket");
  } finally { await harness.close(); }
});

test("HTTP fails closed without a trusted client identity or when the RPC fails", async () => {
  const missingClient = await startHarness({ omitClientId: true });
  try {
    const r = await fetch(missingClient.base + "/api/pledge", { method: "POST", headers: json });
    assert.equal(r.status, 503);
    assert.equal(missingClient.db.calls.length, 0);
  } finally { await missingClient.close(); }
  const db = { calls: [], async rpc(name) {
    this.calls.push(name);
    return { data: null, error: { code: "SIMULATED_DOWN" } };
  } };
  const unavailable = await startHarness({ db });
  try {
    const before = await fetch(unavailable.base + "/api/pledge");
    assert.equal(before.status, 503);
    const post = await fetch(unavailable.base + "/api/pledge", { method: "POST", headers: json });
    assert.equal(post.status, 503);
    assert.equal(post.headers.get("set-cookie"), null);
    assert.deepEqual(db.calls, ["ctg_pledge_count_prod", "ctg_pledge_record_prod"]);
  } finally { await unavailable.close(); }
});

test("invalid database counter responses fail closed instead of showing zero", async () => {
  const db = { async rpc() { return { data: null, error: null }; } };
  const harness = await startHarness({ db });
  try {
    const count = await fetch(harness.base + "/api/pledge");
    assert.equal(count.status, 503, "Null counter must not masquerade as zero");
    const post = await fetch(harness.base + "/api/pledge", { method: "POST", headers: json });
    assert.equal(post.status, 503, "Null record result must not produce receipt");
    assert.equal(post.headers.get("set-cookie"), null);
  } finally { await harness.close(); }
});

test("real HTTP simulation rejects the removed name-collection endpoint", async () => {
  const harness = await startHarness();
  try {
    const response = await fetch(harness.base + "/api/pledge/name", {
      method: "POST", headers: json, body: JSON.stringify({ displayName: "Test Name" }),
    });
    assert.equal(response.status, 404);
    assert.equal(harness.db.receipts.size, 0);
  } finally { await harness.close(); }
});

test("production HTTP route wiring remains off until separate launch and proxy-verification gates", () => {
  const pledge = fs.readFileSync(path.resolve(__dirname, "../app/api/pledge/route.ts"), "utf8");
  const teams = fs.readFileSync(path.resolve(__dirname, "../app/api/pledge/teams/route.ts"), "utf8");
  const source = fs.readFileSync(path.resolve(__dirname, "../lib/pledge/production-http.mjs"), "utf8");
  const gate = fs.readFileSync(path.resolve(__dirname, "../lib/pledge/production-write.ts"), "utf8");
  const fixtureConfig = fs.readFileSync(path.resolve(__dirname, "../next.config.ts"), "utf8");
  for (const route of [pledge, teams]) {
    assert.match(route, /productionPledgeWritesEnabled\(\)/);
    assert.match(route, /handleProductionPledgeRequest\(request\)/);
  }
  assert.match(gate, /CTG_PLEDGE_PROD_COUNT_ENABLED === "1"/);
  assert.match(gate, /CTG_PLEDGE_PROD_PROXY_VERIFIED === "1"/);
  assert.match(gate, /productionPledgeConfigured\(process\.env\)/);
  assert.match(gate, /verifiedVercelClientIp\(request\.headers\)/);
  const boundary = fs.readFileSync(path.resolve(__dirname, "../lib/pledge/proxy-boundary.mjs"), "utf8");
  assert.match(boundary, /x-vercel-forwarded-for/);
  assert.match(boundary, /isIP\(value\)/);
  assert.doesNotMatch(gate, /request\.headers\.get\("x-real-ip"\)/);
  assert.match(fixtureConfig, /"@\/lib\/pledge\/production-write": pledgeWriteStub/);
  assert.doesNotMatch(source, /createClient|service_role|sb_secret_|process\.env/);
  assert.match(source, /productionPledgeConfigured/);
  assert.match(source, /productionPledgeOriginAllowed/);
  assert.match(source, /ctg_pledge_set_teams_prod/);
  assert.match(source, /ctg_pledge_withdraw_prod/);
  assert.doesNotMatch(source, /pledgeSchoolCatalog|fixtureTables/);
});


test("anonymous withdrawal requires a receipt, same origin, and explicit empty confirmation payload", async () => {
  const harness = await startHarness();
  try {
    const base = harness.base;
    const noCookie = await fetch(base + "/api/pledge/withdraw", {
      method: "POST", headers: json, body: "{}",
    });
    assert.equal(noCookie.status, 401);
    const originalCalls = harness.db.calls.length;
    const recorded = await fetch(base + "/api/pledge", { method: "POST", headers: json });
    assert.equal(recorded.status, 200);
    const cookie = cookieFrom(recorded);
    const selected = await fetch(base + "/api/pledge/teams", {
      method: "POST", headers: { ...json, cookie }, body: JSON.stringify({ slugs: ["duke"] }),
    });
    assert.equal(selected.status, 200);
    assert.equal(harness.db.receipts.size, 1);
    assert.equal(harness.db.favorites.size, 1);
    for (const headers of [
      { ...json, cookie, origin: "https://evil.example" },
      { ...json, cookie, "x-test-host": "www.celebratethegame.org" },
    ]) {
      const rejected = await fetch(base + "/api/pledge/withdraw", {
        method: "POST", headers, body: "{}",
      });
      assert.equal(rejected.status, 403);
      assert.equal(rejected.headers.get("set-cookie"), null);
    }
    const bad = await fetch(base + "/api/pledge/withdraw", {
      method: "POST", headers: { ...json, cookie }, body: JSON.stringify({ email: "unwanted@example.org" }),
    });
    assert.equal(bad.status, 400);
    assert.equal(harness.db.receipts.size, 1, "Unsafe inputs must never delete the pledge");
    const withdrawn = await fetch(base + "/api/pledge/withdraw", {
      method: "POST", headers: { ...json, cookie }, body: "{}",
    });
    assert.equal(withdrawn.status, 200);
    assert.deepEqual(await withdrawn.json(), { withdrawn: true, count: 0 });
    const cleared = withdrawn.headers.get("set-cookie");
    assert.match(cleared, /^ctg_pledge_receipt=;/);
    for (const attribute of ["max-age=0", "httponly", "secure", "samesite=lax", "path=/"]) {
      assert.ok(cleared.toLowerCase().includes(attribute), "Missing removal cookie attribute " + attribute);
    }
    assert.equal(harness.db.receipts.size, 0);
    assert.equal(harness.db.favorites.size, 0, "Favorite teams must be removed with withdrawal");
    const repeat = await fetch(base + "/api/pledge/withdraw", {
      method: "POST", headers: { ...json, cookie }, body: "{}",
    });
    assert.equal(repeat.status, 200);
    assert.deepEqual(await repeat.json(), { withdrawn: false, count: 0 });
    assert.match(repeat.headers.get("set-cookie"), /max-age=0/i);
    assert.equal((await fetch(base + "/api/pledge", { method: "GET" })).status, 200);
    assert.equal((await fetch(base + "/api/pledge/withdraw", { method: "GET" })).status, 405);
    assert.ok(harness.db.calls.length > originalCalls);
  } finally { await harness.close(); }
});

test("withdrawal errors fail closed, keeping the browser receipt for retry", async () => {
  const db = fakeDatabase();
  const liveRpc = db.rpc.bind(db);
  db.rpc = async (name, args) => name === "ctg_pledge_withdraw_prod"
    ? { data: null, error: { code: "SIMULATED_DOWN" } }
    : liveRpc(name, args);
  const harness = await startHarness({ db });
  try {
    const recorded = await fetch(harness.base + "/api/pledge", { method: "POST", headers: json });
    const cookie = cookieFrom(recorded);
    const result = await fetch(harness.base + "/api/pledge/withdraw", {
      method: "POST", headers: { ...json, cookie }, body: "{}",
    });
    assert.equal(result.status, 503);
    assert.equal(result.headers.get("set-cookie"), null, "Do not clear cookie if DB withdrawal failed");
    assert.equal(db.receipts.size, 1);
  } finally { await harness.close(); }
});

test("returning browser is recognized without counting again, even after refresh", async () => {
  const harness = await startHarness();
  try {
    const base = harness.base;
    const noReceipt = await fetch(base + "/api/pledge/status");
    assert.equal(noReceipt.status, 200);
    assert.deepEqual(await noReceipt.json(), { pledged: false });
    assert.equal(harness.db.calls.filter(x => x.name === "ctg_pledge_receipt_status_prod").length, 0,
      "Missing cookie must never make a privileged receipt lookup");
    const first = await fetch(base + "/api/pledge", { method: "POST", headers: json, body: "{}" });
    assert.equal(first.status, 200);
    const cookie = cookieFrom(first);
    const status = await fetch(base + "/api/pledge/status", { headers: { cookie } });
    assert.equal(status.status, 200);
    assert.deepEqual(await status.json(), { pledged: true });
    assert.equal(status.headers.get("set-cookie"), null);
    assert.match(status.headers.get("cache-control"), /no-store/);
    const repeat = await fetch(base + "/api/pledge", {
      method: "POST", headers: { ...json, cookie }, body: "{}",
    });
    assert.equal(repeat.status, 200);
    assert.deepEqual(await repeat.json(), { status: "already_recorded", count: 1 });
    assert.equal(harness.db.receipts.size, 1);
    const different = await fetch(base + "/api/pledge/status", {
      headers: { cookie: "ctg_pledge_receipt=" + "a".repeat(64) },
    });
    assert.equal(different.status, 200);
    assert.deepEqual(await different.json(), { pledged: false });
    const wrongHost = await fetch(base + "/api/pledge/status", {
      headers: { cookie, "x-test-host": "not-our-site.example" },
    });
    assert.equal(wrongHost.status, 403);
    const denied = await fetch(base + "/api/pledge/status", {
      method: "POST", headers: json, body: "{}",
    });
    assert.equal(denied.status, 405);
    const withdraw = await fetch(base + "/api/pledge/withdraw", {
      method: "POST", headers: { ...json, cookie }, body: "{}",
    });
    assert.equal(withdraw.status, 200);
    const withdrawnStatus = await fetch(base + "/api/pledge/status", { headers: { cookie } });
    assert.equal(withdrawnStatus.status, 200);
    assert.deepEqual(await withdrawnStatus.json(), { pledged: false });
    assert.equal(harness.db.receipts.size, 0);
  } finally { await harness.close(); }
});

test("receipt-status database failure never disguises itself as not pledged", async () => {
  const db = fakeDatabase();
  const baseRpc = db.rpc.bind(db);
  db.rpc = async (name, args) => name === "ctg_pledge_receipt_status_prod"
    ? { data: null, error: { code: "SIMULATED_DOWN" } }
    : baseRpc(name, args);
  const harness = await startHarness({ db });
  try {
    const first = await fetch(harness.base + "/api/pledge", { method: "POST", headers: json });
    const cookie = cookieFrom(first);
    assert.ok(cookie);
    const status = await fetch(harness.base + "/api/pledge/status", { headers: { cookie } });
    assert.equal(status.status, 503);
    assert.equal(status.headers.get("set-cookie"), null);
    assert.equal(db.receipts.size, 1);
  } finally { await harness.close(); }
});
