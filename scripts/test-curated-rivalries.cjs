/* eslint-disable @typescript-eslint/no-require-imports -- Node regression suite */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const featured = read("lib/rivalries/featuredCollection.ts");
const index = read("app/rivalries/page.tsx");
const directory = read("app/rivalries/RivalryDirectory.tsx");
const css = read("app/rivalries/page.module.css");
const stories = JSON.parse(read("lib/rivalries/featuresCurated.json"));
const ids = JSON.parse(featured.match(/featuredRivalryIds = (\[[\s\S]*?\]) as const/)[1]);
const g6 = JSON.parse(featured.match(/featuredG6RivalryIds = (\[[\s\S]*?\]) as const/)[1]);
const legacy = JSON.parse(featured.match(/rivalryNameNotes: Readonly<Record<string, RivalryNameNote>> = (\{[\s\S]*?\});\nexport const extraRivalrySearchTerms/)[1]);
test("forty unique selected rivalries, at least five G6, including the Milk Can", () => {
 assert.equal(ids.length, 40); assert.equal(new Set(ids).size, 40);
 assert.ok(g6.length >= 5); assert.ok(g6.every((id)=>ids.includes(id)));
 assert.ok(g6.includes("fresno-boise-milk-can"));
 for (const id of ["heroes-game","farmageddon","florida-georgia","clean-old-fashioned-hate","notre-dame-usc"]) assert.ok(ids.includes(id));
});
test("additional featured stories have substantial articles", () => {
 assert.equal(Object.keys(stories).length, 6);
 for(const [id, paragraphs] of Object.entries(stories)) {
  assert.ok(ids.includes(id), id);
  assert.ok(paragraphs.join(" ").split(/\s+/).length >= 275, id);
  assert.ok(paragraphs.length >= 4, id);
 }
});
test("retired and alternate names are indexed with sourced history", () => {
 for (const [id,alias] of [["red-river-rivalry","Red River Shootout"],["oregon-state-rivalry","Civil War"],
 ["missouri-kansas","Border War"],["florida-georgia","World's Largest Outdoor Cocktail Party"]]) {
  assert.ok(legacy[id].alternates.includes(alias), id);
  assert.ok(legacy[id].history.length > 50, id);
  assert.match(legacy[id].source, /^https:\/\//, id);
 }
});
test("directory searches the whole verified collection, not just featured; retains alternates and aliases", () => {
 assert.match(index,/allVerifiedRivalries\.filter/);
 assert.match(index,/getFullRivalryArticle\(rivalry\.id\)/);
 assert.match(index,/rivalryNameNotes\[rivalry\.id\]/);
 assert.match(index,/mascots/);
 assert.match(directory,/words\.every/);
 assert.match(directory,/entry\.searchTerms/);
 assert.match(directory,/school\.searchTerms/);
 assert.match(directory,/type="search"/);
 assert.match(directory,/aria-live="polite"/);
 assert.match(directory,/href=\{\`\/rivalries\//);
});
test("school-colored cards use primary plus vertically striped verified secondary", () => {
 assert.match(index,/getSchoolColorPresentation/);
 assert.match(index,/profile\.second\.hex/);
 const panels = read("components/rivalries/RivalrySchoolPanels.tsx");
 const panelsCSS = read("components/rivalries/RivalrySchoolPanels.module.css");
 assert.match(directory, /<RivalrySchoolPanels/);
 assert.match(read("components/home/DailySpotlight.tsx"), /<RivalrySchoolPanels/);
 assert.match(read("app/schools/[slug]/SchoolRivalriesSection.tsx"), /<RivalrySchoolPanels/);
 assert.match(panels, /--stripe-color/);
 assert.match(panels, /fallback="none"/);
 assert.match(panelsCSS, /\.featuredTeam::before\s*\{[^}]*width:\s*clamp\(7px, 4cqi, 18px\)/);
 assert.match(panelsCSS, /\.featuredTeam::before\s*\{[^}]*left:\s*clamp\(5px, 3\.5cqi, 14px\)/);
 assert.match(panelsCSS, /\.featuredTeam:not\(:first-child\)::before\s*\{[^}]*right:\s*clamp\(5px, 3\.5cqi, 14px\)/);
 assert.doesNotMatch(panelsCSS, /\.featuredTeam::before[^}]*skew\(/);
});
test("research branch has automated deployments disabled", () => {
 const v=JSON.parse(read("vercel.json"));
 assert.equal(v.git.deploymentEnabled["feature/ctg-rivalries-curated40-2026-12-03"],false);
 assert.equal(v.git.deploymentEnabled["feature/ctg-rivalries-card-polish-names-2026-12-03"],false);
});

test("featured title is unnumbered, centered and visually uniform without legacy-name badges", () => {
 assert.match(directory, /<h2 id="featured-heading">Featured Rivalries<\/h2>/);
 assert.doesNotMatch(directory, /40 Featured Rivalries|styles\.alternateName/);
 assert.match(css, /\.featuredBody\{[^}]*align-items:center;[^}]*text-align:center;/);
 assert.match(css, /\.featuredBody h3\{[^}]*justify-content:center;[^}]*text-align:center;/);
 assert.match(css, /\.featuredLink\{[^}]*margin-top:auto;/);
 assert.match(css, /\.featuredGrid\{[^}]*display:grid;/);
});
test("renamed rivalries include dates in their headers, article text, and sources", () => {
 const article = read("app/rivalries/[id]/page.tsx");
 const articleCSS = read("app/rivalries/[id]/page.module.css");
 assert.match(article,/nameNote\?\.label/);
 assert.match(article,/nameNote\?\.history/);
 assert.match(articleCSS,/width:24px/);
 assert.match(articleCSS,/right:18px/);
 for(const [id,oldName,year,file] of [
  ["red-river-rivalry","Red River Shootout","2005","lib/rivalries/featuresWaveFour.json"],
  ["oregon-state-rivalry","Civil War","2020","lib/rivalries/featuresWaveOne.json"],
  ["missouri-kansas","Border War","2004","lib/rivalries/featuresFinal36B.json"],
  ["florida-georgia","World's Largest Outdoor Cocktail Party","2006","lib/rivalries/featuresCurated.json"],
 ]) {
  const n=legacy[id];
  assert.ok(n.label?.includes(oldName), id+" header label");
  assert.ok(n.label?.includes(year), id+" header year");
  assert.ok(n.history?.includes(year), id+" sourced context year");
  const full=JSON.parse(read(file))[id].join(" ");
  assert.ok(full.includes(oldName), id+" article historic name");
  assert.ok(full.includes(year), id+" article year");
  assert.ok(full.trim().split(/\s+/).length >= 300, id+" article length");
 }
});
