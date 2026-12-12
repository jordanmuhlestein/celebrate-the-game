/* eslint-disable @typescript-eslint/no-require-imports */
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");

const read = (path) => readFileSync(path, "utf8");

test("BYU-to-Utah rivalry journey has a published article", () => {
  const articles = JSON.parse(read("lib/rivalries/featuresShortOnly12.json"));
  assert.ok(Array.isArray(articles["holy-war"]) && articles["holy-war"].length > 0);
  const rivalries = read("lib/rivalries/verifiedPilots.ts");
  assert.match(rivalries, /id: "holy-war"/);
  assert.match(rivalries, /schools: \["brigham-young", "utah"\]/);
});

test("Experience next-step only links to published rivalry articles", () => {
  const page = read("app/experiences/[slug]/page.tsx");
  const nextStory = read("app/experiences/[slug]/ExperienceRivalryNext.tsx");
  assert.match(nextStory, /getPilotRivalriesForSchool\(schoolSlug\)/);
  assert.match(nextStory, /getFullRivalryArticle\(rivalry\.id\)/);
  assert.match(nextStory, /href=\{`\/rivalries\/\$\{featuredRivalry\.id\}`\}/);
  assert.equal([...page.matchAll(/<ExperienceRivalryNext schoolSlug=/g)].length, 3);
  assert.match(page, /aria-label="Breadcrumb"/);
  assert.match(page, /href="\/experiences">On Campus<\/Link>/);
});

test("The rivalry article provides a route to the other school", () => {
  const page = read("app/rivalries/[id]/page.tsx");
  assert.match(page, /href=\{"\/schools\/" \+ school\.slug\}/);
  assert.match(page, /<Link href="\/rivalries"/);
});
