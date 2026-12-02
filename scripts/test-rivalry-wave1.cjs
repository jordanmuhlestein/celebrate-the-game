/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS regression tests. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");
const registry = read("lib/rivalries/verifiedPilots.ts");
const pairs = read("lib/rivalries/waveOnePairs.ts");
const colors = JSON.parse(read("lib/verifiedSchoolColorPalettes.json"));
const page = read("app/schools/[slug]/page.tsx");
const cards = read("app/schools/[slug]/SchoolRivalriesSection.tsx");

const expected = {
  "palmetto-bowl": ["clemson", "south-carolina"],
  "sunshine-showdown": ["florida", "florida-state"],
  "fsu-miami": ["florida-state", "miami"],
  "commonwealth-cup": ["virginia", "virginia-tech"],
  "duke-unc": ["duke", "north-carolina"],
  "unc-nc-state": ["north-carolina", "north-carolina-state"],
  "souths-oldest-rivalry": ["north-carolina", "virginia"],
  "big-game": ["cal", "stanford"],
  "apple-cup": ["washington", "washington-state"],
  "oregon-state-rivalry": ["oregon", "oregon-state"],
};

test("Wave 1 has ten source-backed relationships spanning sixteen canonical schools", () => {
  assert.equal((pairs.match(/\n    id: "/g) || []).length, 10);
  const all = new Set();
  for (const [id, schoolPair] of Object.entries(expected)) {
    schoolPair.forEach(slug => all.add(slug));
    assert.match(pairs, new RegExp('id: "' + id + '"'));
    assert.ok(pairs.includes('schools: ["' + schoolPair.join('", "') + '"]'), id);
    assert.ok((registry.match(new RegExp('"' + schoolPair[0] + '":', "g")) || []).length > 0);
    assert.ok((registry.match(new RegExp('"' + schoolPair[1] + '":', "g")) || []).length > 0);
  }
  assert.equal(all.size, 16);
  assert.match(registry, /\.\.\.expandedRivalries, \.\.\.waveOneRivalries/);
});

test("every Wave 1 story has two card paragraphs and linked source disclosures", () => {
  const chunks = pairs.split(/(?=\n    id: ")/).slice(1);
  assert.equal(chunks.length, 10);
  for (const chunk of chunks) {
    const links = chunk.match(/https:\/\//g) || [];
    assert.ok(links.length >= 2, "Need at least two institutional source URLs for " + chunk.slice(0, 50));
    assert.match(chunk, /paragraphs: \[/);
    assert.match(chunk, /highlight: "/);
    assert.match(chunk, /backgroundNote: "/);
    assert.match(chunk, /status: "(Active|Intermittent|Historic)"/);
  }
  assert.match(cards, /card\.sources\.map/);
  assert.match(cards, /cards\.slice\(0, 3\)/);
  assert.match(cards, /cards\.slice\(3\)/);
  assert.doesNotMatch(cards.slice(cards.indexOf('className={styles.identityArtwork}'),cards.indexOf('className={styles.cardBody}')), /ColorName|colorLabel|<small/);
});

test("Clemson, Florida, Virginia and UNC lead with their best-known rivalries", () => {
  for (const expr of [
    /clemson: \["palmetto-bowl", "auburn-clemson"\]/,
    /florida: \["sunshine-showdown", "auburn-florida"\]/,
    /virginia: \["commonwealth-cup", "souths-oldest-rivalry"\]/,
    /"north-carolina": \["duke-unc", "unc-nc-state", "souths-oldest-rivalry"\]/,
    /"florida-state": \["sunshine-showdown", "fsu-miami"\]/,
  ]) assert.match(registry,expr);
  assert.match(registry,/pairs\.sort\(/);
});

test("all seven previously unverified Wave 1 rivals have official color sources", () => {
  const values = {
    virginia: "#232D4B", "virginia-tech": "#861F41",
    "north-carolina": "#4B9CD3", "north-carolina-state": "#CC0000",
    cal: "#002676", stanford: "#8C1515", "oregon-state": "#D73F09",
  };
  for (const [slug,hex] of Object.entries(values)) {
    assert.equal(colors[slug]?.profile?.first?.hex, hex);
    assert.match(colors[slug].profile.source.href, /^https:\/\//);
  }
});

test("Wave 1 code keeps reciprocal links and production isolation", () => {
  assert.match(page, /getPilotRivalriesForSchool\(slug\)/);
  assert.match(cards,/card\.opponentSlug/);
  assert.doesNotMatch(pairs,/\.upsert\(|\.insert\(|\.update\(/);
  const vercel = JSON.parse(read("vercel.json"));
  assert.equal(vercel.git.deploymentEnabled["feature/ctg-rivalry-wave1-readonly-2026-12-01"], false);
});
