/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS authorization regression harness. */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");
const keys = [
  "CTG_CONTRIBUTOR_PILOT_ENABLED", "CTG_CONTRIBUTOR_TARGET",
  "NEXT_PUBLIC_CTG_DEV_SUPABASE_URL", "CTG_CONTRIBUTOR_DEV_SERVICE_ROLE_KEY",
  "NEXT_PUBLIC_CTG_DEV_SUPABASE_ANON_KEY", "CTG_CONTRIBUTOR_EDITOR_IDS",
  "VERCEL_ENV", "CTG_EDITOR_PRODUCTION_ENABLED", "CTG_CONTRIBUTOR_EDITOR_ORIGIN",
  "CTG_PREVIEW_FIXTURES", "NEXT_PUBLIC_CTG_FIXTURE_MODE",
  "CTG_CONTRIBUTOR_PHOTOS_ENABLED", "NEXT_PUBLIC_CTG_PILOT_PHOTOS",
  "CTG_ANALYTICS_PREVIEW_FIXTURE",
];

function setFakePreviewEnv() {
  Object.assign(process.env, {
    CTG_CONTRIBUTOR_PILOT_ENABLED: "1",
    CTG_CONTRIBUTOR_TARGET: "development",
    NEXT_PUBLIC_CTG_DEV_SUPABASE_URL: "https://wkgyajmdxygnbfwxdgrz.supabase.co",
    CTG_CONTRIBUTOR_DEV_SERVICE_ROLE_KEY: "fake-in-memory-test-key-only",
    NEXT_PUBLIC_CTG_DEV_SUPABASE_ANON_KEY: "fake-in-memory-test-key-only",
    CTG_CONTRIBUTOR_EDITOR_IDS: "mock-founder-id",
    VERCEL_ENV: "preview",
    CTG_EDITOR_PRODUCTION_ENABLED: "0",
    CTG_CONTRIBUTOR_EDITOR_ORIGIN: "",
    CTG_PREVIEW_FIXTURES: "0",
    NEXT_PUBLIC_CTG_FIXTURE_MODE: "0",
    CTG_CONTRIBUTOR_PHOTOS_ENABLED: "0",
    NEXT_PUBLIC_CTG_PILOT_PHOTOS: "0",
    CTG_ANALYTICS_PREVIEW_FIXTURE: "1",
  });
}

function importActualTypeScript(relativePath, override) {
  const filename = path.join(root, relativePath);
  const input = fs.readFileSync(filename, "utf8");
  const { outputText } = ts.transpileModule(input, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    fileName: filename,
    reportDiagnostics: true,
  });
  const compiled = new Module(filename, module);
  compiled.filename = filename;
  compiled.paths = Module._nodeModulePaths(path.dirname(filename));
  const originalRequire = compiled.require.bind(compiled);
  compiled.require = (name) => (name in override ? override[name] : originalRequire(name));
  compiled._compile(outputText, filename);
  return compiled.exports;
}

function founderUser(overrides = {}) {
  return {
    id: "mock-founder-id",
    email: "example@invalid.example",
    email_confirmed_at: "2026-12-05T00:00:00.000Z",
    identities: [{ provider: "google" }],
    ...overrides,
  };
}

function request(days = "30", authorization = null) {
  const headers = new Headers();
  if (authorization) headers.set("authorization", authorization);
  return {
    headers,
    url: "https://preview.example.invalid/api/editor/analytics-preview?days=" + days,
  };
}

test("founder analytics route enforces actual runtime authentication and never exposes private data", async (t) => {
  const saved = Object.fromEntries(keys.map(k => [k, process.env[k]]));
  let authResponse = { data: { user: founderUser() }, error: null };
  let getUserCalls = 0;
  let requestedToken = null;
  const fakeSupabase = {
    createClient: () => ({
      auth: {
        getUser: async (token) => {
          getUserCalls++;
          requestedToken = token;
          return authResponse;
        },
      },
    }),
  };
  try {
    setFakePreviewEnv();
    const server = importActualTypeScript("lib/server.ts", {
      "@supabase/supabase-js": fakeSupabase,
    });
    const route = importActualTypeScript("app/api/editor/analytics-preview/route.ts", {
      "../../../../lib/server": server,
    });
    const responseError = async (req) => {
      const response = await route.GET(req);
      const payload = await response.json();
      assert.notEqual(payload.source, "sample", "Denied requests must never include metrics");
      assert.equal(response.headers.get("cache-control"), "private, no-store");
      return { response, payload };
    };

    await t.test("missing bearer token is rejected 401 without contacting Auth", async () => {
      getUserCalls = 0;
      const { response } = await responseError(request());
      assert.equal(response.status, 401);
      assert.equal(getUserCalls, 0);
    });

    await t.test("invalid bearer token is rejected 401", async () => {
      authResponse = { data: { user: null }, error: new Error("invalid token") };
      const { response } = await responseError(request("30", "Bearer invalid-test-token"));
      assert.equal(response.status, 401);
      assert.equal(requestedToken, "invalid-test-token");
    });

    await t.test("valid Google user absent from allowlist is rejected 403", async () => {
      authResponse = { data: { user: founderUser({ id: "other-user" }) }, error: null };
      const { response } = await responseError(request("30", "Bearer valid-test-token"));
      assert.equal(response.status, 403);
    });

    await t.test("allowlisted user without Google identity is rejected 403", async () => {
      authResponse = { data: { user: founderUser({ identities: [{ provider: "email" }] }) }, error: null };
      const { response } = await responseError(request("30", "Bearer valid-test-token"));
      assert.equal(response.status, 403);
    });

    await t.test("allowlisted Google user without confirmed email is rejected 403", async () => {
      authResponse = { data: { user: founderUser({ email_confirmed_at: null }) }, error: null };
      const { response } = await responseError(request("30", "Bearer valid-test-token"));
      assert.equal(response.status, 403);
    });

    await t.test("no allowlist is fail-closed with 403", async () => {
      process.env.CTG_CONTRIBUTOR_EDITOR_IDS = "";
      authResponse = { data: { user: founderUser() }, error: null };
      const { response } = await responseError(request("30", "Bearer valid-test-token"));
      assert.equal(response.status, 403);
      process.env.CTG_CONTRIBUTOR_EDITOR_IDS = "mock-founder-id";
    });

    await t.test("approved Google identity returns only fake no-store statistics", async () => {
      authResponse = { data: { user: founderUser() }, error: null };
      for (const [input, expected] of [["7", 7], ["30", 30], ["90", 90], ["999", 30]]) {
        const response = await route.GET(request(input, "Bearer valid-test-token"));
        assert.equal(response.status, 200);
        assert.equal(response.headers.get("cache-control"), "private, no-store");
        const payload = await response.json();
        assert.equal(payload.source, "sample");
        assert.equal(payload.days, expected);
        assert.match(payload.notice, /ILLUSTRATIVE DATA ONLY/);
        assert.ok(payload.summary.every(s => typeof s.value === "number"));
        assert.equal(requestedToken, "valid-test-token");
      }
    });

    await t.test("production fails closed even if someone sets visual-preview fixture flag", async () => {
      process.env.VERCEL_ENV = "production";
      process.env.CTG_EDITOR_PRODUCTION_ENABLED = "0";
      process.env.CTG_ANALYTICS_PREVIEW_FIXTURE = "1";
      authResponse = { data: { user: founderUser() }, error: null };
      const { response } = await responseError(request("30", "Bearer valid-test-token"));
      assert.equal(response.status, 503);
    });
  } finally {
    for (const key of keys) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
  }
});
