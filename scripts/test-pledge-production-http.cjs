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
  const privateNames = new Map();
  const schools = new Set([
    "duke", "utah", "boise-state", "notre-dame", "wake-forest",
    "miami-(ohio)", "san-jose-state-", "nevada---las-vegas",
  ]);
  const calls = [];
  return {
    receipts, windows, favorites, privateNames, schools, calls,
    async rpc(name, args = {}) {
      calls.push({ name, args });
      if (name === "ctg_pledge_count_prod") {
        return { data: receipts.size, error: null };
      }
      if (name === "ctg_pledge_record_prod") {
        if (receipts.has(args.p_receipt_hash)) {
          return { data: { status: "already_recorded", count: receipts.size }, error: null };
        }
        const attempts = (windows.get(args.p_rate_hash) ?? 0) + 1;
        windows.set(args.p_rate_hash, attempts);
        if (attempts > 10) {
          return { data: { status: "rate_limited" }, error: null };
        }
        receipts.add(args.p_receipt_hash);
        return { data: { status: "recorded", count: receipts.size }, error: null };
      }
      if (name === "ctg_pledge_set_name_prod") {
        if (!receipts.has(args.p_receipt_hash)) return { data: null, error: { code: "P0001" } };
        if (args.p_display_name === "") privateNames.delete(args.p_receipt_hash);
        else privateNames.set(args.p_receipt_hash, args.p_display_name);
        return { data: { saved: true, has_name: privateNames.has(args.p_receipt_hash) }, error: null };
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
    const post = await fetch(harness.base + "/api/pledge", { method: "POST", headers: json });
    assert.equal(post.status, 503);
    assert.equal(post.headers.get("set-cookie"), null);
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

test("HTTP rate limiting cannot be evaded by spoofed forwarded-for request headers", async () => {
  const harness = await startHarness();
  try {
    const base = harness.base;
    for (let i = 1; i <= 11; i++) {
      const response = await fetch(base + "/api/pledge", {
        method: "POST",
        headers: { ...json, "x-forwarded-for": "203.0.113." + i },
      });
      assert.equal(response.status, i <= 10 ? 200 : 429, "Rate bucket request " + i);
      if (i === 11) assert.equal(response.headers.get("set-cookie"), null);
    }
    assert.equal(harness.db.receipts.size, 10);
    assert.equal(harness.db.windows.size, 1, "Client-supplied forwarded-for must not change trusted bucket");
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

test("real HTTP simulation permits optional founder-private name, replacement and removal only after pledge", async () => {
  const harness = await startHarness();
  try {
    const base = harness.base;
    const beforePledge = await fetch(base + "/api/pledge/name", {
      method: "POST", headers: json, body: JSON.stringify({ displayName: "A Supporter" }),
    });
    assert.equal(beforePledge.status, 401);
    const first = await fetch(base + "/api/pledge", { method: "POST", headers: json });
    assert.equal(first.status, 200);
    const cookie = cookieFrom(first);
    const crossOrigin = await fetch(base + "/api/pledge/name", {
      method: "POST", headers: { "origin": "https://evil.example", "cookie": cookie, "content-type": "application/json" },
      body: JSON.stringify({ displayName: "A Supporter" }),
    });
    assert.equal(crossOrigin.status, 403);
    const html = await fetch(base + "/api/pledge/name", {
      method: "POST", headers: { ...json, cookie },
      body: JSON.stringify({ displayName: "<script>" }),
    });
    assert.equal(html.status, 400);
    const email = await fetch(base + "/api/pledge/name", {
      method: "POST", headers: { ...json, cookie },
      body: JSON.stringify({ displayName: "private@example.com" }),
    });
    assert.equal(email.status, 400);
    const save = await fetch(base + "/api/pledge/name", {
      method: "POST", headers: { ...json, cookie },
      body: JSON.stringify({ displayName: "  José    Fan " }),
    });
    assert.equal(save.status, 200);
    assert.deepEqual(await save.json(), { saved: true, hasName: true });
    assert.equal(harness.db.privateNames.size,1);
    assert.equal([...harness.db.privateNames.values()][0],"José Fan");
    const replace = await fetch(base + "/api/pledge/name", {
      method: "POST", headers: { ...json, cookie },
      body: JSON.stringify({ displayName: "Another Supporter" }),
    });
    assert.equal(replace.status, 200);
    assert.equal([...harness.db.privateNames.values()][0],"Another Supporter");
    assert.ok(!(await replace.clone().text()).includes("Another Supporter"),"Name must not echo to client");
    const clear = await fetch(base + "/api/pledge/name", {
      method: "POST", headers: { ...json, cookie },
      body: JSON.stringify({ displayName: "" }),
    });
    assert.equal(clear.status,200);
    assert.deepEqual(await clear.json(),{ saved:true, hasName:false });
    assert.equal(harness.db.privateNames.size,0);
    assert.equal(harness.db.receipts.size,1,"Removing a name must not erase the pledge");
  } finally { await harness.close(); }
});

test("proposed HTTP module is not wired to production pledge routes or to credentials", () => {
  const pledge = fs.readFileSync(path.resolve(__dirname, "../app/api/pledge/route.ts"), "utf8");
  const teams = fs.readFileSync(path.resolve(__dirname, "../app/api/pledge/teams/route.ts"), "utf8");
  const source = fs.readFileSync(path.resolve(__dirname, "../lib/pledge/production-http.mjs"), "utf8");
  assert.doesNotMatch(pledge + teams, /production-http|handleProductionPledgeHttp|ctg_pledge_.*_prod/);
  assert.doesNotMatch(source, /createClient|service_role|sb_secret_|process\.env/);
  assert.match(source, /productionPledgeConfigured/);
  assert.match(source, /productionPledgeOriginAllowed/);
  assert.match(source, /ctg_pledge_set_teams_prod/);
  assert.doesNotMatch(source, /pledgeSchoolCatalog|fixtureTables/);
});
