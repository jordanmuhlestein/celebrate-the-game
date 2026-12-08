/* eslint-disable @typescript-eslint/no-require-imports */
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");

const read = name => readFileSync(resolve(__dirname, "..", name), "utf8");

test("hourly privacy cleanup plan is independently guarded, never a production migration", () => {
  const sql = read("docs/pledge/PROPOSED-HOURLY-RATE-RETENTION.sql");
  assert.match(sql, /BEGIN;\s*DO \$blocked\$/);
  assert.match(sql, /RAISE EXCEPTION[\s\S]*has NOT been approved/);
  assert.match(sql, /CREATE EXTENSION IF NOT EXISTS pg_cron/);
  assert.match(sql, /cron\.schedule\(/);
  assert.match(sql, /'5 \* \* \* \*'/);
  assert.match(sql, /DELETE FROM ctg_pledge\.rate_windows\s+WHERE window_start < now\(\) - interval '48 hours'/);
  assert.doesNotMatch(sql, /DELETE FROM ctg_pledge\.affirmations|DELETE FROM ctg_pledge\.favorite_schools/);
  assert.match(sql, /COMMIT;\s*$/);
});

test("pledge disclosures distinguish anonymous receipt records from a verified fan census", () => {
  const policy = read("docs/pledge/PRIVACY-RETENTION-AND-ABUSE-REVIEW.md");
  const http = read("lib/pledge/production-http.mjs");
  const proposed = read("docs/pledge/PROPOSED-PRODUCTION-SCHEMA.sql");
  assert.match(policy, /two-step browser-receipt withdrawal feature/i);
  assert.match(policy, /founder approved retaining a private HMAC receipt/i);
  assert.match(policy, /while the pledge remains counted/i);
  assert.match(policy, /Lost-cookie limitation accepted for disclosure/i);
  assert.match(policy, /same browser while its receipt survives/i);
  const statusRoute = read("app/api/pledge/status/route.ts");
  assert.match(statusRoute, /productionPledgeWritesEnabled\(\)/);
  assert.match(statusRoute, /status: 503/);
  assert.doesNotMatch(statusRoute, /export async function POST/);
  const ui = read("app/pledge/PledgeExperience.tsx");
  assert.match(ui, /fetch\("\/api\/pledge\/status"/);
  assert.match(ui, /pledgeSubmitRef\.current/);
  assert.match(ui, /navigator\.locks\.request\("ctg-pledge-submit"/);
  assert.match(ui, /const check = await fetch\("\/api\/pledge\/status"/);
  assert.match(ui, /receiptState !== "ready"/);
  assert.match(ui, /Already counted in this browser/);
  assert.match(ui, /Try checking again/);
  const statusSql = read("docs/pledge/PROPOSED-PRODUCTION-SCHEMA.sql");
  assert.match(statusSql, /CREATE FUNCTION public\.ctg_pledge_receipt_status_prod/);
  assert.match(statusSql, /REVOKE ALL ON FUNCTION public\.ctg_pledge_receipt_status_prod\(text\)/);
  assert.match(statusSql, /GRANT EXECUTE ON FUNCTION public\.ctg_pledge_receipt_status_prod\(text\)\s+TO service_role/);
  assert.match(read("lib/pledge/production-http.mjs"), /ctg_pledge_receipt_status_prod/);
  assert.match(policy, /lost or has expired/i);
  assert.match(read("app/pledge/PledgeExperience.tsx"), /Withdraw a pledge recorded in this browser/);
  assert.match(read("app/pledge/PledgeExperience.tsx"), /productionRecordingEnabled &&/);
  const route = read("app/api/pledge/withdraw/route.ts");
  assert.match(route, /productionPledgeWritesEnabled\(\)/);
  assert.match(route, /status: 503/);
  const handler = read("lib/pledge/production-http.mjs");
  assert.match(handler, /ctg_pledge_withdraw_prod/);
  assert.match(handler, /Max-Age=0; HttpOnly; Secure; SameSite=Lax/);
  assert.match(proposed, /CREATE FUNCTION public\.ctg_pledge_withdraw_prod/);
  assert.match(proposed, /FROM PUBLIC, anon, authenticated/);
  assert.match(policy, /not individually verified fans/i);
  assert.match(policy, /250 new pledges per verified network address per hour/i);
  assert.match(policy, /only if hourly cleanup is installed and monitored/i);
  assert.match(http, /HttpOnly; Secure; SameSite=Lax/);
  assert.match(http, /Max-Age=15552000/);
  assert.match(proposed, /IF v_attempts > 250 THEN/);
  assert.match(proposed, /window_start < now\(\) - interval '48 hours'/);
});
