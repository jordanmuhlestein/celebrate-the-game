/* eslint-disable @typescript-eslint/no-require-imports -- Node regression tests. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const names = ["One", "Two", "Three", "Four", "Five"];
const waves = names.map((name) => JSON.parse(read("lib/rivalries/featuresWave" + name + ".json")));
const all = Object.assign({}, ...waves);
const registry = read("lib/rivalries/verifiedPilots.ts");
const card = read("app/schools/[slug]/SchoolRivalriesSection.tsx");
const school = read("app/schools/[slug]/page.tsx");
const article = read("app/rivalries/[id]/page.tsx");
const colors = JSON.parse(read("lib/verifiedSchoolColorPalettes.json"));

test("all fifty unique sourced rivalry features are 300–500 words", () => {
  assert.deepEqual(waves.map((wave) => Object.keys(wave).length), [10, 10, 10, 10, 10]);
  assert.equal(Object.keys(all).length, 50, "duplicate rivalry ids across waves");
  for (const [id, paragraphs] of Object.entries(all)) {
    assert.ok(/^[a-z0-9-]+$/.test(id), id);
    assert.ok(Array.isArray(paragraphs) && paragraphs.length >= 5, id);
    const words = paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(words >= 300 && words <= 500, id + " has " + words + " words");
    assert.ok(paragraphs.every((p) => typeof p === "string" && p.trim()), id);
    assert.ok(!paragraphs.join(" ").includes("**"), id + " unrendered Markdown");
  }
});

test("every story is accessible from either university via one canonical article route", () => {
  const modules = names.map((name) => read("lib/rivalries/wave" + name + "Pairs.ts"));
  for (const id of Object.keys(all)) {
    assert.equal(modules.filter((code) => (code.includes('id: "' + id + '"') || code.includes('"id": "' + id + '"'))).length, 1,
      "Each long-form article must match exactly one shared pair registry: " + id);
  }
  for (const name of names) assert.ok(registry.includes("...wave" + name + "Rivalries"));
  assert.match(card, /card\.articleHref/);
  assert.match(card, /Read the full rivalry story/);
  assert.match(school, /getFullRivalryArticle\(rivalry\.id\)/);
  assert.match(school, /"\/rivalries\/" \+ rivalry\.id/);
  assert.match(article, /generateStaticParams/);
  assert.match(article, /rivalry\.schools\.map/);
  assert.match(article, /rivalry\.sources\.map/);
});

test("verified color palettes include founder-approved secondary Army athletics colors", () => {
  assert.equal(colors.tulsa.profile.first.hex, "#003595");
  assert.equal(colors.tulsa.profile.second.hex, "#D0B787");
  assert.equal(colors.troy.profile.first.hex, "#910039");
  assert.equal(colors.troy.profile.second.hex, "#000000");
  assert.deepEqual([colors.army.profile.first.hex, colors.army.profile.second.hex], ["#000000", "#D4BF91"]);
  assert.equal(colors.army.profile.additionalColors[0].hex, "#B2B4B3");
  assert.match(article, /isReviewedColorSelection\(palette\)/);
  const vercel = JSON.parse(read("vercel.json"));
  assert.equal(vercel.git.deploymentEnabled["feature/ctg-rivalries-waves1-3-articles-readonly-2026-12-01"], false);
});

test("article pages are entirely read-only and carry no unlicensed university images", () => {
  assert.doesNotMatch(article, /\.from\(|\.insert\(|\.update\(|\.upsert\(/);
  assert.doesNotMatch(article, /<Image|<img/);
});

test("Battle of I-75 separates 2011 official award from 2012 physical trophy", () => {
  const story = all["battle-i75"].join(" ");
  const cards = read("lib/rivalries/waveTwoPairs.ts");
  assert.match(story, /officially awarded in 2011/);
  assert.match(story, /2012, when the completed sculpture was first hoisted/);
  assert.match(cards, /officially awarded in 2011/);
  assert.doesNotMatch(cards, /trophy was first awarded in 2012/);
});

test("published stories do not contain editor-facing process language", () => {
  for (const [id, paragraphs] of Object.entries(all)) {
    const story = paragraphs.join(" ");
    assert.doesNotMatch(story, /For Celebrate The Game|for Celebrate The Game|We should not write|There is a (particularly|wonderful) (good )?reason for Celebrate The Game/, id);
  }
});

test("Battle for the Bones card describes a bronzed rather than solid-bronze object", () => {
  const cardCopy = read("lib/rivalries/waveFivePairs.ts");
  const entry = cardCopy.split('"id": "battle-for-the-bones"')[1].split('"id":')[0];
  assert.match(entry, /100-pound bronzed rack of barbecue ribs/);
  assert.doesNotMatch(entry, /The trophy is bronze/);
});

test("school profiles expose vetted rivalry cards but not unreviewed legacy rows", () => {
  assert.match(school, /getPilotRivalriesForSchool\(slug\)/);
  assert.doesNotMatch(school, /from\("rivalries"\)/);
  assert.doesNotMatch(school, /Additional Rivalry References|legacyRivalries/);
  const vercel = JSON.parse(read("vercel.json"));
  assert.equal(vercel.git.deploymentEnabled["fix/ctg-published-rivalries-audit-2026-12-01"], false);
});
