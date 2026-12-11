/* eslint-disable @typescript-eslint/no-require-imports -- Node's built-in CommonJS test runner. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const waveNames = ["One", "Two", "Three", "Four", "Five"];
const articlePaths = [
  ...waveNames.map((name) => "lib/rivalries/featuresWave" + name + ".json"),
  "lib/rivalries/featuresFinal36A.json",
  "lib/rivalries/featuresFinal36B.json",
  "lib/rivalries/featuresShortOnly12.json",
];
const groups = articlePaths.map((p) => JSON.parse(read(p)));
const articles = Object.assign({}, ...groups);
const registryFiles = [
  "verifiedPilots.ts",
  "expandedPairs.ts",
  ...waveNames.map((name) => "wave" + name + "Pairs.ts"),
  "final36PairsA.ts",
  "final36PairsB.ts",
];
const registryTexts = registryFiles.map((file) => read("lib/rivalries/" + file));
const registryIds = registryTexts.flatMap((s) => [
  ...[...s.matchAll(/\bid:\s*"([^"]+)"/g)].map((m) => m[1]),
  ...[...s.matchAll(/"id":\s*"([^"]+)"/g)].map((m) => m[1]),
]);
const classicIds = [
  "holy-war", "iron-bowl", "old-wagon-wheel", "byu-boise-state",
  "byu-wyoming", "byu-sdsu-basketball", "byu-colorado-state",
  "deep-south-oldest-rivalry", "auburn-lsu", "auburn-florida",
  "auburn-georgia-tech", "auburn-clemson",
];

test("all 89 canonical rivalry relationships have exactly one 300-500 word full feature", () => {
  assert.deepEqual(groups.map((group) => Object.keys(group).length), [10,10,10,10,10,14,13,12]);
  assert.equal(Object.keys(articles).length, 89, "duplicate full-feature keys");
  assert.equal(registryIds.length, 89, "registry must have exactly 89 relationships");
  assert.equal(new Set(registryIds).size, 89, "no duplicate relationship IDs");
  assert.deepEqual(Object.keys(articles).sort(), [...new Set(registryIds)].sort(), "one full story per rivalry");
  for (const [id, paragraphs] of Object.entries(articles)) {
    assert.ok(Array.isArray(paragraphs) && paragraphs.length >= 5, id + " paragraphs");
    assert.ok(paragraphs.every((p) => typeof p === "string" && p.trim()), id + " text");
    const wc = paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(wc >= 300 && wc <= 500, id + " has " + wc + " words");
  }
});

test("all twelve founding rivalry stories preserve their original shared canonical IDs", () => {
  const staged = groups[groups.length - 1];
  assert.deepEqual(Object.keys(staged), classicIds);
  for (const id of classicIds) {
    assert.equal(registryIds.filter((slug) => slug === id).length, 1, id + " duplicate/missing");
    assert.ok(articles[id], id + " article missing");
  }
});

test("full article resolver and curated directory expose all 95 stories with no short-only remainder", () => {
  const resolver = read("lib/rivalries/fullArticles.ts");
  const library = read("app/rivalries/page.tsx");
  const articlePage = read("app/rivalries/[id]/page.tsx");
  const school = read("app/schools/[slug]/page.tsx");
  assert.match(resolver, /\.\.\.featuresShortOnly12/);
  assert.match(resolver, /\.\.\.featuresFinal36B/);
  assert.match(resolver, /\.\.\.featuresCurated/);
  assert.match(library, /allVerifiedRivalries\.filter/);
  assert.match(library, /getFullRivalryArticle\(rivalry\.id\)/);
  assert.match(library, /<RivalryDirectory entries=\{pilotEntries\} basketball=\{preview\}\/>/);
  assert.equal(Object.keys(articles).length + Object.keys(JSON.parse(read("lib/rivalries/featuresCurated.json"))).length, 95);
  assert.doesNotMatch(library, /earlierSnapshots|additional short histories|Explore 77/);
  assert.match(articlePage, /generateStaticParams/);
  assert.match(school, /getFullRivalryArticle\(rivalry\.id\)/);
  assert.match(school, /"\/rivalries\/" \+ rivalry\.id/);
});

test("official NDSU and Air Force colors are sourced, and the branch cannot auto-deploy", () => {
  const palettes = JSON.parse(read("lib/verifiedSchoolColorPalettes.json"));
  assert.equal(palettes["air-force"].profile.first.hex, "#003594");
  assert.equal(palettes["air-force"].profile.second.hex, "#002554");
  assert.equal(palettes["north-dakota-state"].profile.first.hex, "#00583D");
  assert.equal(palettes["north-dakota-state"].profile.second.hex, "#FFC425");
  const vercel = JSON.parse(read("vercel.json"));
  assert.equal(vercel.git.deploymentEnabled["research/ctg-rivalries-full-articles-12-2026-12-02"], false);
});
