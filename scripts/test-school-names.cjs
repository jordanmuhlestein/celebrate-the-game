/* eslint-disable @typescript-eslint/no-require-imports -- Node's CommonJS test runner */
const test = require("node:test");
const assert = require("node:assert/strict");
const stories = require("../lib/schoolNameStories.json");
const fs = require("node:fs");

test("publish the twelve approved name stories together with sources and no internal notes", () => {
  const pilot = ["brigham-young", "ohio-state", "alabama", "texas-tech", "saint-louis-university",
    "university-of-california-irvine", "notre-dame", "auburn", "georgia", "utah", "stanford", "campbell-university"];
  for (const slug of pilot) assert.ok(stories[slug], slug);
  for (const [slug, story] of Object.entries(stories)) {
    assert.ok(story.opening && story.subtitle && story.sections.length && story.sources.length, slug);
    assert.ok(story.facts.every(({label, value}) => label && value), slug);
    assert.ok(story.sources.every(({title, href}) => title && new URL(href).protocol === "https:"), slug);
    assert.doesNotMatch(JSON.stringify(story), /Founder review only|docs\.google\.com|Draft 1|Yellow •|Red •/);
  }
});

test("both school templates offer names beside colors", () => {
  for (const name of ["page", "ExpansionSchoolProfile"]) {
    const page = fs.readFileSync("app/schools/[slug]/" + name + ".tsx", "utf8");
    assert.match(page, /SchoolColorsSection[\s\S]+<SchoolNamesSection slug=\{slug\}/);
  }
});
