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
  assert.match(policy, /no self-service withdrawal\/deletion route/i);
  assert.match(policy, /not individually verified fans/i);
  assert.match(policy, /250 new pledges per verified network address per hour/i);
  assert.match(policy, /only if hourly cleanup is installed and monitored/i);
  assert.match(http, /HttpOnly; Secure; SameSite=Lax/);
  assert.match(http, /Max-Age=15552000/);
  assert.match(proposed, /IF v_attempts > 250 THEN/);
  assert.match(proposed, /window_start < now\(\) - interval '48 hours'/);
});
