/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS regression suite. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const pairs = read("lib/rivalries/waveThreePairs.ts");
const registry = read("lib/rivalries/verifiedPilots.ts");
const colorGuard = read("lib/schoolColorPresentation.ts");
const cards = read("app/schools/[slug]/SchoolRivalriesSection.tsx");
const colors = JSON.parse(read("lib/verifiedSchoolColorPalettes.json"));

const expected = {
  "army-navy": ["army", "navy"],
  "old-oaken-bucket": ["indiana", "purdue"],
  "paul-bunyan": ["michigan", "michigan-state"],
  "victory-bell-usc-ucla": ["ucla", "usc"],
  "iron-skillet": ["smu", "tcu"],
  "i4-rivalry": ["ucf", "usf"],
  "i35-rivalry": ["texas-state", "utsa"],
  "battle-i10": ["new-mexico-state", "utep"],
  "fremont-cannon": ["nevada---las-vegas", "nevada-reno"],
  "wku-mtsu": ["middle-tennessee-state", "western-kentucky"],
};

test("ten Wave 3 rivalry pairs connect twenty existing canonical school profiles", () => {
  assert.equal((pairs.match(/\n    id: "/g) || []).length, 10);
  const unique = new Set();
  for (const [id, schools] of Object.entries(expected)) {
    assert.ok(pairs.includes('id: "' + id + '"'), id);
    assert.ok(pairs.includes('schools: ["' + schools.join('", "') + '"]'), id);
    for (const slug of schools) {
      unique.add(slug);
      assert.ok(registry.includes('"' + slug + '":'), "missing university " + slug);
    }
  }
  assert.equal(unique.size, 20);
  assert.match(registry, /\.\.\.waveTwoRivalries, \.\.\.waveThreeRivalries/);
});

test("all ten cards have a two-paragraph, accessible, source-linked presentation", () => {
  const parts = pairs.split(/(?=\n    id: ")/).slice(1);
  assert.equal(parts.length, 10);
  for (const part of parts) {
    assert.match(part, /paragraphs: \[/);
    assert.match(part, /highlight: "/);
    assert.match(part, /backgroundNote: "/);
    assert.match(part, /status: "(Active|Intermittent|Historic)"/);
    assert.ok((part.match(/https:\/\//g) || []).length >= 2, "needs two source URLs");
  }
  assert.match(cards, /card\.opponents\.map/);
  assert.match(cards, /cards\.slice\(0, 3\)/);
  assert.match(cards, /cards\.slice\(3\)/);
  const banner = cards.slice(cards.indexOf("<RivalrySchoolPanels schools="), cards.indexOf("className={styles.cardBody}"));
  assert.match(banner, /card\.sourceSchoolName/);
  assert.match(banner, /opponent\.name/);
  assert.doesNotMatch(banner, /ColorName|colorLabel|<small/);
});

test("historical and 2026 schedule pauses cannot be presented as ongoing annual matches", () => {
  assert.match(pairs, /no annual renewal is established/);
  assert.match(pairs, /football stopped meeting after 2022/i);
  assert.match(pairs, /not yet been played/);
  assert.match(pairs, /no 2026 football matchup|2026 football game did not appear|football game did not appear/);
  assert.match(pairs, /status: "Historic"/);
  assert.match(pairs, /status: "Intermittent"/);
  assert.doesNotMatch(pairs, /\*\*[A-Za-z]/, "card JSX does not interpret Markdown emphasis");
});

test("seven university-sourced palettes and the founder-approved Army secondary selection are preserved", () => {
  const expectedColors = {
    navy: "#00225B",
    smu: "#354CA1",
    usf: "#006747",
    "texas-state": "#501214",
    "new-mexico-state": "#8C0B42",
    "western-kentucky": "#B01E24",
    "middle-tennessee-state": "#007BC3",
  };
  for (const [slug, color] of Object.entries(expectedColors)) {
    assert.equal(colors[slug]?.profile?.first?.hex, color, slug);
    assert.match(colors[slug].profile.source.href, /^https:\/\//, slug);
    assert.equal(colors[slug].profile.source.checkedOn, "2026-12-01");
  }
  assert.equal(colors.army?.profile?.first?.hex, "#000000");
  assert.equal(colors.army?.profile?.second?.hex, "#D4BF91");
  assert.equal(colors.army?.profile?.additionalColors?.[0]?.hex, "#B2B4B3");
  assert.doesNotMatch(colorGuard, /COLOR_REVIEW_HOLDS = \[[^\]]*"army"/);
});

test("Wave 3 feature keeps production database and deployment protection untouched", () => {
  assert.doesNotMatch(pairs, /\.insert\(|\.upsert\(|\.update\(/);
  const vercel = JSON.parse(read("vercel.json"));
  assert.equal(vercel.git.deploymentEnabled["feature/ctg-rivalry-wave3-readonly-2026-12-01"], false);
});
