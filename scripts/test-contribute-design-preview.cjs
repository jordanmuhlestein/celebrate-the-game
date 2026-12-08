/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
function read(relative) { return readFileSync(path.resolve(__dirname, "..", relative), "utf8"); }

test("first-party contributor page disables intake without production gates", () => {
  const page = read("app/contribute/page.tsx");
  const form = read("app/contribute/ContributionPreviewForm.tsx");
  assert.match(page, /robots:\s*\{\s*index:\s*true/);
  assert.match(page, /Story and correction submissions are temporarily unavailable/);
  assert.match(page, /Nothing you enter will be sent or saved/);
  assert.match(page, /intakeEnabled = false/);
  assert.match(page, /requireIntakeConfiguration\(\)/);
  assert.match(form, /event\.preventDefault\(\)/);
  assert.match(form, /if \(!intakeEnabled \|\| kind === "photo" \|\| busy\) return;/);
  assert.match(form, /kind === "photo" \? \(\s*<section className=\{styles\.photoNotice\}/);
  assert.match(form, /disabled=\{!intakeEnabled \|\| busy \|\| !agrees\}/);
  assert.match(form, /No submission, upload, storage, or email is connected/);
  assert.match(form, /fetch\("\/api\/contribute"/);
  assert.doesNotMatch(page, /createClient|fetch\(/);
});

test("form offers stories, corrections, and gated photographs with optional accountless identity", () => {
  const form = read("app/contribute/ContributionPreviewForm.tsx");
  assert.match(form, /value: "story"/);
  assert.match(form, /value: "correction"/);
  assert.match(form, /value: "photo"/);
  assert.match(form, /type="button"/);
  assert.match(form, /aria-pressed=/);
  assert.match(form, /key=\{"school-" \+ school\}/);
  assert.match(form, /name="article_url"/);
  assert.match(form, /need an account to share/);
  assert.match(form, /Photograph submissions are not open yet/);
  assert.doesNotMatch(form, /type="file"/);
  assert.match(form, /mission_attested: agrees/);
});

test("fixture-only preview stays isolated while Contribute replaces Feedback in navigation", () => {
  const config = JSON.parse(read("vercel.json"));
  assert.equal(config.git.deploymentEnabled["feature/ctg-contribute-ui-review-2026-12-03"], false);
  assert.equal(config.git.deploymentEnabled["feature/ctg-contribute-integration-phase3-2026-12-04"], false);
  const nav = read("components/Navbar.tsx");
  assert.match(nav, /href: "\/contribute", label: "Contribute"/);
  assert.doesNotMatch(nav, /href: "\/feedback", label: "Feedback"/);
});

test("mission promise welcomes difficult history without denigrating players or schools", () => {
  const page = read("app/contribute/page.tsx");
  assert.match(page, /Celebrate generously\. Tell the truth\. Respect everyone\./);
  assert.match(page, /honest\s+accounts of difficult history/);
  assert.match(page, /firsthand memories, helpful corrections/);
  assert.match(page, /players, coaches, officials, fans, teams, schools, and conferences/);
  assert.match(page, /Cheer for your school without tearing down another/);
  assert.match(page, /Personal attacks, put-downs/);
  assert.match(page, /deliberately misleading claims/);
  assert.match(page, /aria-labelledby="contribute-community-promise"/);
});

test("fixture builds replace every new contributor API with a deny-all implementation", () => {
  const config = read("next.config.ts");
  assert.match(config, /"@\/lib\/contributions\/intake": contributorStub/);
  assert.match(config, /config\.resolve\.alias\["@\/lib\/contributions\/intake"\]/);
  const stub = read("lib/contributions/fixture-intake.ts");
  assert.match(stub, /const disabled = \(\): never/);
  assert.match(stub, /export function contributionDb/);
  assert.doesNotMatch(stub, /supabase-js|supabase\.co|sb_secret_/i);
});
