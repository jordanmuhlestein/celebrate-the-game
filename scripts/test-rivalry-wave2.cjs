/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS regression suite. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const pairs = read("lib/rivalries/waveTwoPairs.ts");
const registry = read("lib/rivalries/verifiedPilots.ts");
const cards = read("app/schools/[slug]/SchoolRivalriesSection.tsx");
const colorPresentation = read("lib/schoolColorPresentation.ts");
const palettes = JSON.parse(read("lib/verifiedSchoolColorPalettes.json"));

const expected = {
  "battle-i75": ["bowling-green", "toledo"],
  "battle-wagon-wheel": ["akron", "kent-state"],
  "battle-of-the-bricks": ["miami-(ohio)", "ohio"],
  "victory-cannon": ["central-michigan", "western-michigan"],
  "bronze-stalk": ["ball-state", "northern-illinois"],
  "appstate-georgia-southern": ["appalachian-state", "georgia-southern"],
  "battle-for-the-belt": ["south-alabama", "troy"],
  "shula-bowl": ["florida-atlantic", "florida-international"],
  "battle-for-the-bell": ["southern-mississippi", "tulane"],
  "bayou-bucket": ["houston", "rice"],
};

test("Wave 2 contains exactly ten shared stories covering twenty canonical school profiles", () => {
  assert.equal((pairs.match(/\n    id: "/g) || []).length, 10);
  const unique = new Set();
  for (const [id, slugs] of Object.entries(expected)) {
    assert.ok(pairs.includes('id: "' + id + '"'), id + " missing");
    assert.ok(pairs.includes('schools: ["' + slugs.join('", "') + '"]'), id + " school IDs not canonical");
    for (const slug of slugs) {
      unique.add(slug);
      assert.ok(registry.includes('"' + slug + '":'), slug + " needs an explicit university name");
    }
  }
  assert.equal(unique.size, 20);
  assert.match(registry, /\.\.\.waveOneRivalries, \.\.\.waveTwoRivalries/);
});

test("all new stories include sourced historic notes and pair-specific research status", () => {
  const chunks = pairs.split(/(?=\n    id: ")/).slice(1);
  assert.equal(chunks.length, 10);
  for (const chunk of chunks) {
    assert.match(chunk, /paragraphs: \[/);
    assert.match(chunk, /highlight: "/);
    assert.match(chunk, /backgroundNote: "/);
    assert.match(chunk, /status: "(Active|Intermittent|Historic)"/);
    assert.ok((chunk.match(/https:\/\//g) || []).length >= 2, "each story needs multiple direct citations");
  }
  assert.match(pairs, /status: "Historic"/);
  assert.match(pairs, /status: "Intermittent"/);
  assert.match(pairs, /NIU football moved|NIU football moved from/);
  assert.match(pairs, /2022–23/);
  // Card data is rendered as ordinary JSX text, not a Markdown parser.
  assert.doesNotMatch(pairs, /\*\*[A-Z]/, "Markdown emphasis must not appear literally in published story cards");
});

test("split rivalry banners display university names and preserve opponent profile navigation", () => {
  const banner = cards.slice(cards.indexOf("<RivalrySchoolPanels schools="), cards.indexOf("className={styles.cardBody}"));
  assert.match(banner, /card\.sourceSchoolName/);
  assert.match(banner, /opponent\.name/);
  assert.match(banner, /opponent\.slug/);
  assert.doesNotMatch(banner, /sourceColorName|opponentColorName|colorLabel|<small/);
  assert.match(cards, /cards\.slice\(0, 3\)/);
  assert.match(cards, /cards\.slice\(3\)/);
});

test("all 14 added university palettes have sources and Troy is no longer on color hold", () => {
  const official = {
    "bowling-green": "#FD5000", toledo: "#003E7E", akron: "#070C72",
    "kent-state": "#003976", "miami-(ohio)": "#C41230",
    "central-michigan": "#6A0032", "western-michigan": "#F1C500",
    "ball-state": "#BA0C2F", "northern-illinois": "#C8102E",
    "florida-atlantic": "#003366", "florida-international": "#081E3F",
    "southern-mississippi": "#000000", rice: "#00205B",
  };
  assert.equal(Object.keys(official).length, 13);
  for (const [slug, hex] of Object.entries(official)) {
    assert.equal(palettes[slug]?.profile?.first?.hex, hex, slug);
    assert.match(palettes[slug]?.profile?.source?.href ?? "", /^https:\/\//);
  }
  // Troy's own 2026 visual toolkit contains explicit digital HEX values.
  assert.equal(palettes.troy.profile.first.hex, "#910039");
  assert.equal(palettes.troy.profile.second.hex, "#000000");
  assert.equal(palettes.troy.profile.source.href,
    "https://www.troy.edu/about-us/offices-departments/office-marketing-communication/all-ways-real-always-troy.html");
  assert.doesNotMatch(colorPresentation, /COLOR_REVIEW_HOLDS = \[[^\]]*"troy"/);
  assert.doesNotMatch(colorPresentation, /COLOR_REVIEW_HOLDS = \[[^\]]*"army"/);
  assert.match(palettes.army.profile.context, /founder-approved secondary reference/);
  assert.equal(palettes.army.profile.source.authority, "secondary");
});

test("do not push research into Supabase or permit auto-deployment of the feature branch", () => {
  assert.doesNotMatch(pairs, /\.insert\(|\.upsert\(|\.update\(/);
  const config = JSON.parse(read("vercel.json"));
  assert.equal(config.git.deploymentEnabled["feature/ctg-rivalry-wave2-readonly-2026-12-01"], false);
});
