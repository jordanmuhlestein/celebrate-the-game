/* eslint-disable @typescript-eslint/no-require-imports -- Node integration regressions. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { allRivalries, existing, newRivalries, pilotSchools, profiles, getPilotRivalriesForSchool, fixtureTables } = require("./rivalry-review-data.cjs");

test("combined release retains 12 published pairs and adds exactly 30 reciprocal pairs across 68 schools", () => {
  assert.equal(existing.length, 12);
  assert.equal(newRivalries.length, 30);
  assert.equal(allRivalries.length, 42);
  assert.equal(new Set(allRivalries.map(({ id }) => id)).size, 42);
  assert.equal(new Set(allRivalries.map(({ schools }) => [...schools].sort().join("|"))).size, 42);
  assert.equal(new Set(allRivalries.flatMap(({ schools }) => schools)).size, 68);
  assert.equal(Object.keys(pilotSchools).length, 68);
  for (const rivalry of allRivalries) {
    assert.equal(rivalry.schools.length, 2);
    for (const slug of rivalry.schools) {
      const rows = getPilotRivalriesForSchool(slug).filter((row) => row.rivalry.id === rivalry.id);
      assert.equal(rows.length, 1, `${slug}: missing or duplicated ${rivalry.id}`);
      assert.equal(rows[0].opponentSlug, rivalry.schools.find((school) => school !== slug));
      assert.equal(rows[0].opponentName, pilotSchools[rows[0].opponentSlug]);
    }
  }
  assert.deepEqual(getPilotRivalriesForSchool("not-a-school"), []);
});

test("all 68 profiles and opponent links resolve in isolated fixtures with unambiguous IDs", () => {
  const schools = fixtureTables.schools;
  assert.equal(new Set(schools.map(({ SchoolSlug }) => SchoolSlug)).size, schools.length);
  assert.equal(new Set(schools.map(({ SchoolID }) => SchoolID)).size, schools.length);
  assert.equal(new Set(fixtureTables.conferences.map(({ ConferenceID }) => ConferenceID)).size, fixtureTables.conferences.length);
  for (const { slug, cards } of profiles) {
    const school = schools.find(({ SchoolSlug }) => SchoolSlug === slug);
    assert.ok(school, `missing profile fixture: ${slug}`);
    assert.ok(school.conferences, `missing conference: ${slug}`);
    for (const { opponentSlug } of cards) {
      assert.ok(schools.some(({ SchoolSlug }) => SchoolSlug === opponentSlug), `missing reciprocal fixture: ${opponentSlug}`);
    }
  }
  // Each wave's separate regression suite checks its canonical slug pairs.
  // Keep this code-only integration suite independent of research manuscripts.
});

test("combined ordering preserves both original flagships and Wave 1 school priorities", () => {
  const expected = {
    "brigham-young": ["holy-war", "old-wagon-wheel"],
    auburn: ["iron-bowl", "deep-south-oldest-rivalry"],
    clemson: ["palmetto-bowl", "auburn-clemson"],
    florida: ["sunshine-showdown", "auburn-florida"],
    "florida-state": ["sunshine-showdown", "fsu-miami"],
    virginia: ["commonwealth-cup", "souths-oldest-rivalry"],
    "north-carolina": ["duke-unc", "unc-nc-state", "souths-oldest-rivalry"],
  };
  for (const [slug, ids] of Object.entries(expected)) {
    assert.deepEqual(getPilotRivalriesForSchool(slug).slice(0, ids.length).map(({ rivalry }) => rivalry.id), ids);
  }
});

test("all new public copy is complete and free of internal editing instructions", () => {
  for (const rivalry of newRivalries) {
    assert.equal(rivalry.paragraphs.length, 2, rivalry.id);
    assert.ok(rivalry.paragraphs.every((paragraph) => paragraph.length > 80), rivalry.id);
    assert.ok(rivalry.sources.length >= 2, rivalry.id);
    assert.equal(new Set(rivalry.sources.map(({ href }) => href)).size, rivalry.sources.length, rivalry.id);
    const publicText = [...rivalry.paragraphs, rivalry.highlight, rivalry.backgroundNote].join(" ");
    assert.doesNotMatch(publicText, /\*\*|do not call|do not imply|do not recast|do not label|avoid silently|do not treat|do not infer|must not be|editorial|before release|no score tables/i, rivalry.id);
  }
});

test("combined review branch retains every exact-branch deployment restriction", () => {
  const config = JSON.parse(fs.readFileSync(path.join(__dirname, "../vercel.json"), "utf8"));
  const branches = [
    "feature/ctg-four-school-color-previews-2026-11-30",
    "feature/ctg-sec-colors-publication-2026-12-01",
    "work/ctg-experiences-photo-pilot-2026-12-01",
    "feature/ctg-stadium-photo-cards-2026-12-01",
    "feature/ctg-school-profile-four-sections-2026-12-01",
    "research/ctg-rivalries-all-schools-2026-12-01",
    ...[1, 2, 3].map((wave) => `feature/ctg-rivalry-wave${wave}-readonly-2026-12-01`),
    "release/ctg-rivalries-waves1-3-2026-12-01",
  ];
  for (const branch of branches) assert.equal(config.git.deploymentEnabled[branch], false, branch);
  assert.ok(Object.values(config.git.deploymentEnabled).every((enabled) => enabled === false));
});
