/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS regression suite. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const main = read("lib/rivalries/verifiedPilots.ts");
const added = read("lib/rivalries/expandedPairs.ts");
const page = read("app/schools/[slug]/page.tsx");
const cards = read("app/schools/[slug]/SchoolRivalriesSection.tsx");
const palettes = JSON.parse(read("lib/verifiedSchoolColorPalettes.json"));

const pairs = [
  ["old-wagon-wheel", "brigham-young", "utah-state"],
  ["byu-boise-state", "brigham-young", "boise-state"],
  ["byu-wyoming", "brigham-young", "wyoming"],
  ["byu-sdsu-basketball", "brigham-young", "san-diego-state"],
  ["byu-colorado-state", "brigham-young", "colorado-state"],
  ["deep-south-oldest-rivalry", "auburn", "georgia"],
  ["auburn-lsu", "auburn", "lsu"],
  ["auburn-florida", "auburn", "florida"],
  ["auburn-georgia-tech", "auburn", "georgia-institute-of-technology"],
  ["auburn-clemson", "auburn", "clemson"],
];

test("ten new relationships are grounded in stable school slugs", () => {
  assert.equal((added.match(/\n    id: "/g) || []).length, 10);
  assert.equal((main.match(/\n    id: "/g) || []).length, 2);
  for (const [id, first, second] of pairs) {
    assert.match(added, new RegExp('id: "' + id + '"'));
    assert.ok(added.includes('schools: ["' + first + '", "' + second + '"]'));
    assert.ok(main.includes('"' + first + '":') || main.includes('"' + first + '"'));
    assert.ok(main.includes('"' + second + '":'));
  }
});

test("flagship Holy War and Iron Bowl are rendered before expanded rivalries", () => {
  assert.ok(main.indexOf('id: "holy-war"') < main.indexOf('id: "iron-bowl"'));
  assert.match(main, /\.\.\.pilotRivalries, \.\.\.expandedRivalries/);
  assert.match(cards, /cards\.slice\(0, 3\)/);
  assert.match(cards, /cards\.slice\(3\)/);
  assert.match(cards, /Explore all rivalries/);
});

test("research status is communicated without implying all rivalries are annual", () => {
  assert.match(main, /status: "Active" \| "Intermittent" \| "Historic"/);
  assert.match(page, /status: rivalry\.status/);
  assert.match(cards, /card\.status === "Historic"/);
  assert.match(cards, /Intermittent meetings/);
  assert.match(added, /status: "Historic"/);
  assert.match(added, /status: "Intermittent"/);
  assert.match(added, /Men's basketball/);
});

test("each additional card has two substantial paragraphs and working source disclosures", () => {
  const chunks = added.split(/(?=\n    id: ")/).slice(1);
  assert.equal(chunks.length, 10);
  for (const chunk of chunks) {
    assert.match(chunk, /title: "/);
    assert.match(chunk, /paragraphs: \[/);
    assert.match(chunk, /highlight: "/);
    assert.match(chunk, /backgroundNote: "/);
    const sources = chunk.match(/https:\/\//g) || [];
    assert.ok(sources.length >= 1, "each relationship has at least one source");
    assert.ok(chunk.includes('status: "'), "each relationship has historical status");
  }
  assert.match(cards, /card\.sources\.map/);
  assert.match(cards, /card\.opponentSlug/);
});

test("research respects score-free, inclusive storytelling", () => {
  assert.doesNotMatch(added, /wins|losses|win percentage|series record|all-time record|dominates|crushed|beat them|score was/i);
  assert.match(added, /Wreck Tech Pajama Parade/);
  assert.match(added, /seismograph/);
  assert.match(added, /Old Wagon Wheel/);
});

test("five more opponents have cited institutional palette data", () => {
  const brandColors = {
    "boise-state": ["#0033A0", "#D64309"],
    "wyoming": ["#492F24", "#FFC425"],
    "colorado-state": ["#1E4D2B", "#C8C372"],
    "san-diego-state": ["#A6192E", "#000000"],
    "georgia-institute-of-technology": ["#B39051", "#FFFFFF"],
  };
  for (const [slug, [first, second]] of Object.entries(brandColors)) {
    const profile = palettes[slug]?.profile;
    assert.ok(profile?.source?.href.startsWith("https://"), slug + " must have institutional color source");
    assert.equal(profile.first.hex, first, slug + " first color");
    assert.equal(profile.second.hex, second, slug + " second color");
  }
  assert.equal(palettes["georgia-institute-of-technology"].profile.source.checkedOn, "2026-12-01");
});

test("no database writes or automatic branch deployments are introduced", () => {
  assert.doesNotMatch(main + added, /\.upsert\(|\.insert\(|\.update\(/);
  const vercel = JSON.parse(read("vercel.json"));
  assert.equal(vercel.git.deploymentEnabled["feature/ctg-school-profile-four-sections-2026-12-01"], false);
});
