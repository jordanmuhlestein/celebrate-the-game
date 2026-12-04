/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
function read(relative) { return readFileSync(path.resolve(__dirname, "..", relative), "utf8"); }

test("CTG contributor design preview is first-party, unindexed, and visibly disabled", () => {
  const page = read("app/contribute/page.tsx");
  const form = read("app/contribute/ContributionPreviewForm.tsx");
  assert.match(page, /robots:\s*\{\s*index:\s*false/);
  assert.match(page, /Design preview/);
  assert.match(page, /Nothing you enter will be saved or sent/);
  assert.match(form, /type="submit" disabled/);
  assert.match(form, /event\.preventDefault\(\)/);
  assert.match(form, /No submission, upload, storage, or email is connected/);
  assert.doesNotMatch(form, /\bfetch\(|\.insert\(|\.rpc\(|action=|formAction=|sendBeacon\(/);
  assert.doesNotMatch(page, /createClient|supabase|fetch\(/i);
});

test("form offers stories, corrections, and deferred photographs with explicit expectations", () => {
  const form = read("app/contribute/ContributionPreviewForm.tsx");
  assert.match(form, /value: "story"/);
  assert.match(form, /value: "correction"/);
  assert.match(form, /value: "photo"/);
  assert.match(form, /type="button"/);
  assert.match(form, /aria-pressed=/);
  assert.match(form, /key=\{"school-" \+ school\}/);
  assert.match(form, /name="article_url"/);
  assert.match(form, /No account to share|need an account to share/);
  assert.match(form, /Photo contributions will open in a later phase/);
  assert.doesNotMatch(form, /type="file"/);
});

test("phase 3 branch prevents auto preview deployments and keeps existing site navigation unchanged", () => {
  const config = JSON.parse(read("vercel.json"));
  assert.equal(config.git.deploymentEnabled["feature/ctg-contribute-ui-review-2026-12-03"], false);
  const nav = read("components/Navbar.tsx");
  assert.doesNotMatch(nav, /href: "\/contribute"/);
});

test("the contributor promise states CTG's truth and respect standard without erasing difficult history", () => {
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

