import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { productionPledgeConfigured } from "../lib/pledge/production-policy.mjs";

const valid = {
  VERCEL: "1",
  VERCEL_ENV: "production",
  CTG_PLEDGE_PROD_ENABLED: "1",
  CTG_PLEDGE_PROD_SUPABASE_URL: "https://uvyojkqnuaxxellhomsp.supabase.co",
  CTG_PLEDGE_PROD_CANONICAL_ORIGIN: "https://celebratethegame.org",
  CTG_PLEDGE_PROD_SERVICE_ROLE_KEY: "sb_secret_" + "a".repeat(36),
  CTG_PLEDGE_PROD_HASH_SECRET: "b".repeat(64),
};
const root = new URL("../", import.meta.url);
const read = file => readFileSync(new URL(file, root), "utf8");

test("production database credentials are not sufficient to turn on count without an explicit flag", () => {
  assert.equal(productionPledgeConfigured({ ...valid, CTG_PLEDGE_PROD_ENABLED: undefined }), false);
  assert.equal(productionPledgeConfigured({ ...valid, CTG_PLEDGE_PROD_ENABLED: "1" }), true);
  assert.match(read("lib/pledge/production-count.ts"), /CTG_PLEDGE_PROD_COUNT_ENABLED === "1"/);
  assert.match(read("lib/pledge/production-count.ts"), /productionPledgeConfigured/);
});

test("public production count endpoint only returns aggregate and never accepts writes", () => {
  const route = read("app/api/pledge/count/route.ts");
  assert.match(route, /export async function GET/);
  assert.doesNotMatch(route, /export async function POST|export async function PUT|export async function DELETE/);
  assert.match(route, /rpc\("ctg_pledge_count_prod"\)/);
  assert.match(route, /\{ count: data \}/);
  assert.match(route, /no-store/);
  assert.doesNotMatch(route, /receipt_hash|favorite_schools|service_role_key/i);
});

test("production pledge writing is still disabled in the existing route", () => {
  const route = read("app/api/pledge/route.ts");
  assert.match(route, /developmentPledgeEnabled\(\)/);
  assert.doesNotMatch(route, /productionPledgeDb|ctg_pledge_record_prod/);
  const page = read("app/pledge/PledgeExperience.tsx");
  assert.match(page, /developmentEnabled \? "\/api\/pledge" : "\/api\/pledge\/count"/);
  assert.match(page, /if \(!developmentEnabled\) \{ setConfirmed\(true\); return; \}/);
});
