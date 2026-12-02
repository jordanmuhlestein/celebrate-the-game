/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS regression suite. */
/* Node built-in test suite: publication-candidate research, not an authorization to release. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const ids = [
  "holy-war", "iron-bowl", "old-wagon-wheel", "byu-boise-state",
  "byu-wyoming", "byu-sdsu-basketball", "byu-colorado-state",
  "deep-south-oldest-rivalry", "auburn-lsu", "auburn-florida",
  "auburn-georgia-tech", "auburn-clemson",
];
const shortCards = read("lib/rivalries/verifiedPilots.ts") + read("lib/rivalries/expandedPairs.ts");
const stagedFeatures = JSON.parse(read("lib/rivalries/featuresShortOnly12.json"));


test("every one of the 12 short-only published IDs has an original 300-500 word source-led candidate", () => {
  assert.equal(new Set(ids).size, 12);
  assert.deepEqual(Object.keys(stagedFeatures), ids);

  for (const id of ids) {
    assert.ok(shortCards.includes('id: "' + id + '"'), id + " not in canonical published short cards");
    const draft = read("research/rivalries/short-only-12/features/" + id + ".md");
    const article = draft.match(/## Original feature article\s+([\s\S]*?)\s+## Reporting evidence/);
    assert.ok(article, id + " missing article body");
    const paragraphs = article[1].trim().split(/\n\s*\n/);
    const words = article[1].trim().split(/\s+/).length;
    assert.ok(words >= 300 && words <= 500, id + " body has " + words + " words");
    assert.ok(paragraphs.length >= 5 && paragraphs.length <= 8, id + " expected short feature paragraphs");
    assert.deepEqual(stagedFeatures[id], paragraphs, id + " staged article JSON and founder-review Markdown must match");
    const sources = draft.match(/\]\(https:\/\//g) || [];
    assert.ok(sources.length >= 3, id + " must cite multiple institutional sources");
    assert.match(draft, /## Editorial review exceptions/, id);
    assert.match(draft, /Founder approved for integration on December 2, 2026/i, id);
    assert.doesNotMatch(article[1], /For Celebrate The Game|published story should|in the research dossier/i, id);
  }
});

test("three independent-source claim-review batches cover exactly the expected 12 IDs", () => {
  const base = "research/rivalries/short-only-12/SECOND-PASS-FACT-CHECK-BATCH-";
  const reviews = [1, 2, 3].map((i) => read(base + i + ".md"));
  for (const id of ids) {
    assert.equal(reviews.filter((text) => text.includes("## " + id + "\n")).length, 1, id);
  }
  assert.ok(reviews.every((text) => text.includes("not a commissioned independent human reviewer")));
});

test("Air Force and NDSU official colors are coded with proper institutional and campaign scope", () => {
  const data = JSON.parse(read("lib/verifiedSchoolColorPalettes.json"));
  assert.equal(data["air-force"].profile.first.hex, "#003594");
  assert.equal(data["air-force"].profile.second.hex, "#002554");
  assert.equal(data["north-dakota-state"].profile.first.hex, "#00583D");
  assert.equal(data["north-dakota-state"].profile.second.hex, "#FFC425");
  assert.match(data["air-force"].profile.source.href, /usafa\.edu\/brand\/brand-colors/);
  assert.match(data["north-dakota-state"].profile.source.href, /ndsu\.edu.*NDSU-Brand-Basics\.pdf/);
});

test("founder-approved stories are now attached to canonical article routes, never deployed from this review branch", () => {
  const config = JSON.parse(read("vercel.json"));
  assert.equal(config.git.deploymentEnabled["research/ctg-rivalries-full-articles-12-2026-12-02"], false);
  const publishedArticles = read("lib/rivalries/fullArticles.ts");
  assert.match(publishedArticles, /import featuresShortOnly12 from/);
  assert.match(publishedArticles, /\.\.\.featuresShortOnly12/);
  assert.doesNotMatch(publishedArticles, /rivalries\/short-only-12/);
});
