/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const read = (file) => fs.readFileSync(path.resolve(__dirname, "..", file), "utf8");
test("approved pledge heading, button and page metadata are aligned", () => {
 const ui = read("app/pledge/PledgeExperience.tsx");
 const page = read("app/pledge/page.tsx");
 assert.match(ui, /<h1 className={styles.heading}>The Respectful Fan Pledge<\/h1>/);
 assert.match(ui, /aria-label="The Respectful Fan Pledge"/);
 assert.match(ui, /"I Take the Pledge"/);
 assert.match(page, /The Respectful Fan Pledge \| Celebrate The Game/);
 assert.doesNotMatch(ui, /<h1[^>]*>Take the Celebrate The Game Pledge<\/h1>/);
});

test("exact final four-sentence, 40-word pledge is untouched", () => {
 const source = read("app/pledge/PledgeExperience.tsx");
 const expected = ["I pledge to cheer for the teams I love and welcome every fan.","In victory or defeat, I will treat opponents and officials with kindness and respect.","I will honor what makes each team special.","I will celebrate the game."];
 const match = source.match(/const pledge = \[([\s\S]*?)\] as const;/);
 assert.ok(match);
 assert.deepEqual([...match[1].matchAll(/"([^"]+)"/g)].map(m=>m[1]),expected);
 assert.equal(expected.join(" ").trim().split(/\s+/).length,40);
});
test("production and fixture modes hard-disable the development database",()=>{
 const server=read("lib/pledge/development.ts");
 assert.match(server,/VERCEL_ENV !== "production"/);
 assert.match(server,/CTG_PREVIEW_FIXTURES !== "1"/);
 assert.match(server,/NEXT_PUBLIC_CTG_FIXTURE_MODE !== "1"/);
 assert.match(server,/CTG_PLEDGE_DEV_WRITES_ENABLED === "1"/);
 assert.match(server,/wkgyajmdxygnbfwxdgrz/);
 assert.match(read("app/api/pledge/route.ts"),/httpOnly: true/);
});
test("one-click path records only after successful server response; guest preview is non-recording",()=>{
 const ui=read("app/pledge/PledgeExperience.tsx");
 assert.match(ui,/method: "POST"/);
 assert.match(ui,/!response.ok/);
 assert.match(ui,/Design preview only. This button does not record a pledge/);
 assert.match(ui,/No pledge was recorded/);
 assert.match(ui,/aria-live="polite"/);
 assert.match(read("app/pledge/PledgeExperience.module.css"),/:focus-visible/);
});
test("teams only follow affirmation and stay optional",()=>{
 const ui=read("app/pledge/PledgeExperience.tsx");
 const route=read("app/api/pledge/teams/route.ts");
 assert.match(ui,/confirmed \?/);
 assert.match(ui,/Favorite teams/);
 assert.match(route,/Pledge receipt missing/);
 assert.match(route,/Unrecognized school/);
 assert.match(route,/ctg_pledge_set_teams_dev/);
});

test("read-only fixture builds alias out every pledge backend reference", () => {
 const config = read("next.config.ts");
 const stub = read("lib/pledge/fixture-development.ts");
 assert.match(config, /"@\/lib\/pledge\/development": pledgeStub/);
 assert.match(config, /config\.resolve\.alias\["@\/lib\/pledge\/development"\] = resolve\(pledgeStub\)/);
 assert.match(stub, /developmentPledgeEnabled\(\): boolean \{ return false; \}/);
 assert.doesNotMatch(stub, /@supabase\/supabase-js|createClient\(/);
});

test("printable keepsake preserves the approved wording without requiring an account", () => {
 const print = read("app/pledge/print/page.tsx");
 const css = read("app/pledge/print/Keepsake.module.css");
 const ui = read("app/pledge/PledgeExperience.tsx");
 const expected = ["I pledge to cheer for the teams I love and welcome every fan.","In victory or defeat, I will treat opponents and officials with kindness and respect.","I will honor what makes each team special.","I will celebrate the game."];
 for (const sentence of expected) assert.ok(print.includes('"' + sentence + '"'));
 assert.match(ui, /href="\/pledge\/print"/);
 assert.match(css, /@media print/);
 assert.match(print, /robots: \{ index: false, follow: false \}/);
});

test("live development HTTP runner is explicit, localhost-only, and cleans up synthetic receipt", () => {
 const source=read("scripts/check-pledge-development-http.mjs");
 assert.match(source,/CTG_PLEDGE_DEV_WRITES_ENABLED/);
 assert.match(source,/127\.0\.0\.1/);
 assert.match(source,/ctg_pledge_cleanup_test_dev/);
 assert.match(source,/already_recorded/);
 assert.match(source,/Origin: "http:\/\/example.org"/);
 const options=read("app/pledge/page.tsx");
 const route=read("app/api/pledge/teams/route.ts");
 assert.match(options,/developmentPledgeEnabled\(\)/);
 assert.match(route,/pledgeSchoolCatalog\.map/);
});

test("confirmation heading takes focus and team actions have accessible names", () => {
 const ui = read("app/pledge/PledgeExperience.tsx");
 assert.match(ui, /confirmationHeadingRef\.current\?\.focus\(\)/);
 assert.match(ui, /tabIndex=\{-1\} ref=\{confirmationHeadingRef\}/);
 assert.match(ui, /aria-labelledby="pledge-confirmed-heading"/);
 assert.match(ui, /role="status" aria-live="polite"/);
 assert.match(ui, /aria-label=\{`Add \$\{s\.name\} to favorite teams`\}/);
 assert.match(ui, /aria-label=\{`Remove \$\{schools\.find/);
 assert.match(ui, /searchRef\.current\?\.focus\(\)/);
});
test("keepsake is isolated from site chrome and vertically centered in print", () => {
 const css = read("app/pledge/print/Keepsake.module.css");
 const globals = read("app/globals.css");
 const page = read("app/pledge/print/page.tsx");
 assert.match(page, /data-pledge-keepsake/);
 assert.match(css, /@media print/);
 assert.match(css, /justify-content: center/);
 assert.match(css, /min-height: 9\.4in/);
 assert.match(globals, /body:has\(main\[data-pledge-keepsake\]\) footer/);
});

test("canonical unusual school slugs rely on the exact directory allowlist", () => {
 const route = read("app/api/pledge/teams/route.ts");
 const catalog = read("lib/pledge/schoolCatalog.ts");
 const integration = read("scripts/check-pledge-development-http.mjs");
 for (const slug of ["san-jose-state-", "miami-(ohio)", "nevada---las-vegas"]) {
   assert.ok(catalog.includes('"slug": "' + slug + '"'), "Canonical catalog should include " + slug);
   assert.ok(integration.includes('"' + slug + '"'), "Integration should test " + slug);
 }
 assert.match(route, /unique\.some\(slug => !known\.has\(slug\)\)/);
 assert.match(route, /s\.length < 1 \|\| s\.length > 128/);
});

test("shareable PNG card preserves all pledge sentences and requires no personal data", () => {
 const share = read("app/pledge/share-card/route.tsx");
 const ui = read("app/pledge/PledgeExperience.tsx");
 const expected = [
  "I pledge to cheer for the teams I love and welcome every fan.",
  "In victory or defeat, I will treat opponents and officials with kindness and respect.",
  "I will honor what makes each team special.",
  "I will celebrate the game.",
 ];
 for (const sentence of expected) assert.ok(share.includes('"' + sentence + '"'));
 assert.match(share, /new ImageResponse/);
 assert.match(share, /width: 1200, height: 630/);
 assert.match(share, /Content-Disposition/);
 assert.doesNotMatch(share, /NEXT_PUBLIC_|process\.env|createClient|cookies\(/);
 assert.match(ui, /href="\/pledge\/share-card"/);
 assert.match(ui, /Download a shareable pledge card/);
 const workflow = read(".github/workflows/pledge-visual-qa.yml");
 assert.match(workflow, /pledge-share-card\.png/);
});

test("pledge uses exact complete 138-school catalog in development and read-only previews", () => {
 const source = read("lib/pledge/schoolCatalog.ts");
 const match = source.match(/export const pledgeSchoolCatalog: readonly PledgeSchoolOption\[\] = (\[[\s\S]*\]);\s*$/);
 assert.ok(match, "Complete development school catalog must be parseable");
 const records = JSON.parse(match[1]);
 assert.equal(records.length, 138);
 const slugs = records.map(s => s.slug);
 assert.equal(new Set(slugs).size, 138);
 assert.ok(records.every(s => s.name && /^[a-z0-9][-a-z0-9()]{0,127}$/.test(s.slug)));
 for (const slug of ["boise-state", "notre-dame", "wake-forest", "san-jose-state-", "miami-(ohio)", "nevada---las-vegas"]) {
   assert.ok(slugs.includes(slug), "Missing canonical school " + slug);
 }
 const page = read("app/pledge/page.tsx");
 const api = read("app/api/pledge/teams/route.ts");
 assert.match(page, /pledgeSchoolCatalog\.map\(s => \(\{ slug: s\.slug, name: s\.name \}\)\)/);
 assert.match(api, /pledgeSchoolCatalog\.map\(s => s\.slug\)/);
 assert.match(page, /supabase\.from\("schools"\)/, "Live school directory must remain authoritative outside fixtures");
 assert.doesNotMatch(api, /fixtureTables\.schools/);
});

test("production launch remains explicitly off and separate from dev backend", () => {
 const gate = read("lib/pledge/development.ts");
 const api = read("app/api/pledge/route.ts");
 const teams = read("app/api/pledge/teams/route.ts");
 const design = read("docs/pledge/PRODUCTION-READINESS.md");
 assert.match(gate, /process\.env\.VERCEL_ENV !== "production"/);
 assert.match(gate, /const DEVELOPMENT_REF = "wkgyajmdxygnbfwxdgrz"/);
 assert.match(api, /if \(!developmentPledgeEnabled\(\)\)/);
 assert.match(teams, /if \(!developmentPledgeEnabled\(\)\)/);
 assert.doesNotMatch(api + teams, /CTG_PLEDGE_PROD_ENABLED|CTG_PLEDGE_PROD_SERVICE_ROLE_KEY/);
 assert.match(design, /NOT AUTHORIZED TO DEPLOY/);
 assert.match(design, /CTG_PLEDGE_PROD_ENABLED/);
 assert.match(design, /live.*public\.schools/i);
 assert.match(design, /rollback/i);
 assert.match(design, /never.*development-only.*cleanup_test_dev/i);
});

test("production configuration matrix is fail-closed and route remains unwired", async () => {
 const { pathToFileURL } = require("node:url");
 const policy = await import(pathToFileURL(path.resolve(__dirname, "../lib/pledge/production-policy.mjs")).href);
 const base = {
  VERCEL: "1",
  VERCEL_ENV: "production",
  CTG_PLEDGE_PROD_ENABLED: "1",
  CTG_PLEDGE_PROD_SUPABASE_URL: "https://uvyojkqnuaxxellhomsp.supabase.co",
  CTG_PLEDGE_PROD_CANONICAL_ORIGIN: "https://celebratethegame.org",
  CTG_PLEDGE_PROD_SERVICE_ROLE_KEY: "sb_secret_" + "x".repeat(40),
  CTG_PLEDGE_PROD_HASH_SECRET: "h".repeat(64),
 };
 assert.equal(policy.productionPledgeConfigured({}), false);
 assert.equal(policy.productionPledgeConfigured(base), true);
 for (const key of ["VERCEL", "VERCEL_ENV", "CTG_PLEDGE_PROD_ENABLED", "CTG_PLEDGE_PROD_SUPABASE_URL",
  "CTG_PLEDGE_PROD_CANONICAL_ORIGIN", "CTG_PLEDGE_PROD_SERVICE_ROLE_KEY", "CTG_PLEDGE_PROD_HASH_SECRET"]) {
  const missing = { ...base };
  delete missing[key];
  assert.equal(policy.productionPledgeConfigured(missing), false, "Missing " + key + " must disable");
 }
 for (const override of [
  { VERCEL: "0" },
  { VERCEL_ENV: "preview" },
  { VERCEL_ENV: "development" },
  { CTG_PLEDGE_PROD_ENABLED: "0" },
  { CTG_PREVIEW_FIXTURES: "1" },
  { NEXT_PUBLIC_CTG_FIXTURE_MODE: "1" },
  { CTG_PLEDGE_PROD_SUPABASE_URL: "https://wkgyajmdxygnbfwxdgrz.supabase.co" },
  { CTG_PLEDGE_PROD_CANONICAL_ORIGIN: "https://evil.example" },
  { CTG_PLEDGE_PROD_CANONICAL_ORIGIN: "http://celebratethegame.org" },
  { CTG_PLEDGE_PROD_SERVICE_ROLE_KEY: "sb_publishable_example" },
  { CTG_PLEDGE_PROD_HASH_SECRET: "short" },
 ]) {
  assert.equal(policy.productionPledgeConfigured({ ...base, ...override }), false, JSON.stringify(override));
 }
 const valid = { origin: "https://celebratethegame.org", host: "celebratethegame.org", protocol: "https:" };
 assert.equal(policy.productionPledgeOriginAllowed(base, valid), true);
 for (const bad of [
  { ...valid, origin: null },
  { ...valid, origin: "https://evil.example" },
  { ...valid, host: "evil.example" },
  { ...valid, host: "www.celebratethegame.org" },
  { ...valid, protocol: "http:" },
 ]) assert.equal(policy.productionPledgeOriginAllowed(base, bad), false);
 assert.equal(policy.productionPledgeOriginAllowed({ ...base, CTG_PLEDGE_PROD_ENABLED: "0" }, valid), false);
 // Only the verified Vercel apex domain is approved. www is not attached.
 assert.equal(policy.productionPledgeConfigured(
  { ...base, CTG_PLEDGE_PROD_CANONICAL_ORIGIN: "https://www.celebratethegame.org" },
 ), false);
 assert.equal(policy.productionPledgeOriginAllowed(
  { ...base, CTG_PLEDGE_PROD_CANONICAL_ORIGIN: "https://www.celebratethegame.org" },
  { origin: "https://www.celebratethegame.org", host: "www.celebratethegame.org", protocol: "https:" },
 ), false);
 const adapter = read("lib/pledge/production.ts");
 assert.match(adapter, /import "server-only"/);
 assert.match(adapter, /if \(!productionPledgeEnabled\(\)\) throw new Error/);
 const api = read("app/api/pledge/route.ts") + read("app/api/pledge/teams/route.ts");
 assert.doesNotMatch(api, /productionPledgeEnabled|productionPledgeDb/);
});

test("production SQL review proposal contains an execution-blocking guard and restricted grants", () => {
 const sql = read("docs/pledge/PROPOSED-PRODUCTION-SCHEMA.sql");
 assert.match(sql, /BEGIN;\s*DO \$blocked\$/);
 assert.match(sql, /RAISE EXCEPTION/);
 assert.match(sql, /NOT been approved for execution/);
 assert.match(sql, /ROLLBACK|COMMIT/);
 for (const name of ["affirmations", "favorite_schools", "rate_windows"]) {
  assert.match(sql, new RegExp("CREATE TABLE ctg_pledge\\." + name));
  assert.match(sql, new RegExp("ALTER TABLE ctg_pledge\\." + name + " ENABLE ROW LEVEL SECURITY"));
 }
 assert.match(sql, /CREATE FUNCTION public\.ctg_pledge_set_teams_prod/);
 assert.match(sql, /FROM public\.schools AS s/);
 assert.match(sql, /FOR SHARE OF s/);
 assert.match(sql, /FOR UPDATE/);
 assert.match(sql, /REVOKE ALL ON FUNCTION public\.ctg_pledge_set_teams_prod/);
 assert.match(sql, /GRANT EXECUTE ON FUNCTION public\.ctg_pledge_set_teams_prod/);
 assert.doesNotMatch(sql, /CREATE FUNCTION.*ctg_pledge_cleanup_test/);
 assert.match(sql, /FROM PUBLIC, anon, authenticated/);
});
