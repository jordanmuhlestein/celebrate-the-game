/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

function read(p) { return readFileSync(path.join(__dirname, "..", p), "utf8"); }
function load(env) {
  const js = ts.transpileModule(read("lib/contributions/editor-notifications.ts"), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS }
  }).outputText;
  const holder = { exports: {} };
  new Function("module", "exports", "require", "process", js)(
    holder, holder.exports, (name) => name === "server-only" ? {} : require(name), { env }
  );
  return holder.exports;
}
const configured = () => ({
  VERCEL_ENV: "production",
  CTG_EDITOR_NOTIFICATIONS_ENABLED: "1",
  CTG_EDITOR_RESEND_API_KEY: "re_" + "x".repeat(20),
  CTG_EDITOR_EMAIL_TO: "owner@example.com",
  CTG_EDITOR_EMAIL_FROM: "notify@example.org",
});

test("email delivery is strictly opt-in, production-only and requires verified-form sender fields", () => {
  const m = load({});
  assert.equal(m.mailIsConfigured(configured()), true);
  assert.equal(m.mailIsConfigured({ ...configured(), CTG_EDITOR_RESEND_API_KEY: undefined, RESEND_API_KEY: "re_" + "y".repeat(20) }), true);
  for (const diff of [
    { VERCEL_ENV: "preview" }, { VERCEL_ENV: undefined },
    { CTG_EDITOR_NOTIFICATIONS_ENABLED: "0" },
    { CTG_EDITOR_RESEND_API_KEY: undefined },
    { CTG_EDITOR_EMAIL_FROM: undefined }, { CTG_EDITOR_EMAIL_FROM: "bad sender" },
    { CTG_EDITOR_EMAIL_TO: "invalid" }
  ]) assert.equal(m.mailIsConfigured({ ...configured(), ...diff }), false);
});

test("Friday digest counts are deterministic and contain only moderation totals", () => {
  const m = load({});
  const now = new Date("2026-12-04T16:00:00.000Z");
  const recent = "2026-12-03T12:00:00.000Z";
  const old = "2026-11-20T12:00:00.000Z";
  assert.deepEqual(m.summarizeEditorialQueue([
    { status: "received", received_at: recent },
    { status: "ready_for_review", received_at: recent },
    { status: "research", received_at: old },
    { status: "needs_information", received_at: recent },
    { status: "approved_for_draft", received_at: recent },
    { status: "declined", received_at: old }
  ], now), { awaiting: 2, followUp: 2, drafting: 1, newThisWeek: 4 });
});

test("new-contribution email is after the successful enqueue, never has user content", () => {
  const api = read("app/api/contribute/route.ts");
  const notify = read("lib/contributions/editor-notifications.ts");
  const insert = api.indexOf('rpc("ctg_pilot_enqueue"');
  const success = api.indexOf("if (error || !data?.id)");
  const mail = api.indexOf("await notifyNewContribution(data.id)");
  assert.ok(insert !== -1 && success > insert && mail > success);
  assert.match(notify, /editor\.celebratethegame\.org\/admin/);
  assert.doesNotMatch(notify, /contributor_email|contributor_name|evidence_notes|description|tokenHash/);
  assert.match(notify, /catch \{/);
  assert.match(notify, /Idempotency-Key/);
});

test("cron refuses unauthorized requests, stays production-only, and is weekly UTC", () => {
  const cron = read("app/api/cron/editor-digest/route.ts");
  const vercel = JSON.parse(read("vercel.json"));
  assert.deepEqual(vercel.crons, [{
    path: "/api/cron/editor-digest", schedule: "0 16 * * 5"
  }]);
  assert.match(cron, /headers\.get\("authorization"\)/);
  assert.match(cron, /requireIntakeConfiguration\(process\.env, \{ allowPaused: true \}\)/);
  assert.match(cron, /mailIsConfigured\(\)/);
  assert.match(cron, /now\.getUTCDay\(\) !== 5/);
  assert.match(cron, /p_limit: 70/);
});
