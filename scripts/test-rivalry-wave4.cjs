/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS tests. */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const source = read("lib/rivalries/waveFourPairs.ts");
const body = source.match(/export const waveFourRivalries: readonly RivalryPilot\[\] = ([\s\S]*?) as const;/);
assert.ok(body, "typed Wave 4 pair registry must be parseable");
const pairs = JSON.parse(body[1]);
const features = JSON.parse(read("lib/rivalries/featuresWaveFour.json"));
const registry = read("lib/rivalries/verifiedPilots.ts");
const palettes = JSON.parse(read("lib/verifiedSchoolColorPalettes.json"));
const fixture = read("lib/preview/fixtures.ts");
const expected = {
  "michigan-ohio-state": ["michigan", "ohio-state"],
  "cy-hawk": ["iowa", "iowa-state"],
  "territorial-cup": ["arizona", "arizona-state"],
  "paul-bunyans-axe": ["minnesota", "wisconsin"],
  "sunflower-showdown": ["kansas", "kansas-state"],
  "red-river-rivalry": ["oklahoma", "texas"],
  "golden-egg": ["mississippi-state", "ole-miss"],
  "backyard-brawl": ["pittsburgh", "west-virginia"],
  "lone-star-showdown": ["texas", "texas-am"],
  "land-of-lincoln": ["illinois", "northwestern"],
};

test("all ten new rivalries are distinct reciprocal pairs on exact canonical slugs", () => {
  assert.equal(pairs.length, 10);
  assert.equal(new Set(pairs.map(p => p.id)).size, 10);
  assert.deepEqual(Object.keys(features).sort(), Object.keys(expected).sort());
  const visited = new Set();
  for (const [id, schoolSlugs] of Object.entries(expected)) {
    const pair = pairs.find(p => p.id === id);
    assert.ok(pair, id);
    assert.deepEqual(pair.schools, schoolSlugs, id);
    for (const slug of schoolSlugs) {
      visited.add(slug);
      assert.ok(registry.includes('"' + slug + '":'), "missing school: " + slug);
      assert.ok(fixture.includes('slug: "' + slug + '"') || fixture.includes('slug:"' + slug + '"'), "missing fixture: " + slug);
    }
  }
  assert.equal(visited.size, 19, "Wave 4 covers 19 distinct slugs including already covered Michigan");
  assert.match(registry, /\.\.\.waveThreeRivalries, \.\.\.waveFourRivalries/);
  assert.match(read("lib/rivalries/fullArticles.ts"), /\.\.\.featuresWaveFour/);
});

test("each new article is 300–500 original words with fully linked sourced cards", () => {
  for (const pair of pairs) {
    assert.equal(pair.paragraphs.length, 2, pair.id);
    assert.ok(pair.paragraphs.every(p => p.length > 40), pair.id);
    assert.ok(pair.highlight?.length >= 40, pair.id);
    assert.ok(pair.backgroundNote?.length >= 50, pair.id);
    assert.ok(["Active", "Intermittent", "Historic"].includes(pair.status), pair.id);
    assert.ok(pair.sources.length >= 2, "needs two source links " + pair.id);
    for (const s of pair.sources) {
      const url = new URL(s.href);
      assert.equal(url.protocol, "https:", pair.id);
      assert.ok(s.title.length >= 14, pair.id);
    }
    const paragraphs = features[pair.id];
    assert.ok(Array.isArray(paragraphs) && paragraphs.length >= 7, pair.id);
    const n = paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(n >= 300 && n <= 500, pair.id + " word count " + n);
    assert.doesNotMatch(paragraphs.join(" "), /<script|<img|!\[|\*\*/i, pair.id);
  }
});

test("four additional verified palettes use authoritative source values", () => {
  const desired = {
    texas: ["#BF5700", "#FFFFFF"],
    oklahoma: ["#841617", "#FFFFFF"],
    pittsburgh: ["#003594", "#FFB81C"],
    "texas-am": ["#500000", "#FFFFFF"],
  };
  for (const [slug, values] of Object.entries(desired)) {
    const p = palettes[slug]?.profile;
    assert.ok(p, slug);
    assert.deepEqual([p.first.hex,p.second.hex], values, slug);
    assert.match(p.source.href, /^https:\/\//);
    assert.equal(p.source.checkedOn, "2026-12-01");
  }
  assert.deepEqual([palettes.army.profile.first.hex, palettes.army.profile.second.hex], ["#000000", "#D4BF91"]);
  assert.equal(palettes.tulsa.profile.first.hex, "#003595");
  assert.equal(palettes.troy.profile.first.hex, "#910039");
});

test("all ten cards have distinct date and trophy cautions", () => {
  const find = (id) => pairs.find(x => x.id === id);
  assert.match(find("territorial-cup").backgroundNote, /not served continuously/);
  assert.match(find("golden-egg").backgroundNote, /1927/);
  assert.match(find("sunflower-showdown").backgroundNote, /disagree about parts/);
  assert.match(find("backyard-brawl").backgroundNote, /2029/);
  assert.equal(find("backyard-brawl").status, "Intermittent");
  assert.match(find("land-of-lincoln").backgroundNote, /2008/);
  assert.match(find("red-river-rivalry").backgroundNote, /1941/);
  assert.match(find("lone-star-showdown").backgroundNote, /2004–05/);
});

test("a beautiful accessible shared story directory lists every feature with zero unlicensed images", () => {
  const directory = read("app/rivalries/page.tsx");
  const css = read("app/rivalries/page.module.css");
  assert.match(registry, /\.\.\.waveFourRivalries/);
  const interactive = read("app/rivalries/RivalryDirectory.tsx");
  assert.match(directory, /allVerifiedRivalries\.filter/);
  assert.match(directory, /<RivalryDirectory entries=\{pilotEntries\} basketball=\{preview\}\/>/);
  assert.match(interactive, /featured\.map/);
  assert.match(interactive, /results\.map/);
  assert.doesNotMatch(directory, /earlierSnapshots\.map/);
  assert.match(directory, /getFullRivalryArticle/);
  assert.match(read("components/rivalries/RivalrySchoolPanels.tsx"), /readableTextOn/);
  assert.match(interactive, /href=\{\`\/rivalries\/\$\{entry\.id\}\`\}/);
  assert.match(directory, /href="\/schools"/);
  assert.match(css, /@media\(max-width:670px\)/);
  assert.match(css, /prefers-reduced-motion/);
  assert.doesNotMatch(directory, /<img|<Image|\.insert\(|\.update\(|\.upsert\(/);
});

test("Wave 4 branch suppresses Preview deployment and cannot write production", () => {
  assert.equal(JSON.parse(read("vercel.json")).git.deploymentEnabled["feature/ctg-rivalry-wave4-2026-12-01"], false);
  assert.doesNotMatch(source, /\.insert\(|\.upsert\(|\.update\(/);
  const articlePage=read("app/rivalries/[id]/page.tsx");
  assert.match(articlePage, /href="\/rivalries"/);
});
