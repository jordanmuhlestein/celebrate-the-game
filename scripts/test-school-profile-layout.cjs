/* eslint-disable @typescript-eslint/no-require-imports -- Node test runner uses CommonJS for this repository's test-*.cjs convention. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (filename) => fs.readFileSync(path.join(root, filename), "utf8");
const page = read("app/schools/[slug]/page.tsx");
const rivalries = read("app/schools/[slug]/SchoolRivalriesSection.tsx");
const css = read("app/schools/[slug]/SchoolProfileOpening.module.css");
const vercel = JSON.parse(read("vercel.json"));

test("profile folds school snapshot into the opening and eliminates abstract hero and redundant school story", () => {
  const header = page.substring(page.indexOf("<header"), page.indexOf("</header>") + 9);
  assert.match(header, /School Snapshot/);
  assert.match(header, /className=\{styles\.identityAccent\}/);
  assert.match(header, /profilePalette\.first\.hex/);
  assert.match(header, /profilePalette\.second\.hex/);
  assert.doesNotMatch(page, /heroVisual|School story|school-introduction/);
  assert.doesNotMatch(css, /\.heroVisual/);
});

test("school profile accent bars are taller on desktop and compact on mobile", () => {
  assert.match(css, /\.identityAccent\s*{[^}]*height:\s*clamp\(36px,\s*3vw,\s*48px\)/);
  assert.match(css, /@media \(max-width: 460px\)[\s\S]*?\.identityAccent\s*{\s*height:\s*32px;/);
});

test("main discovery sections are in the agreed order", () => {
  const sections = ["<SchoolProfileNavigation", "<SchoolColorsSection", "<SchoolNamesSection", 'aria-labelledby="plan-your-visit"', "<BasketballSections", "<SchoolRivalriesSection", "<details className={styles.moreAbout}>"];
  const positions = sections.map((section) => page.indexOf(section));
  assert.ok(positions.every((index) => index > 0), "all sections must be present");
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
});

test("temporary expandable section preserves all five existing school text fields", () => {
  for (const field of [
    "CampusLandmarks", "OffCampusLandmarks", "SchoolWideTraditions",
    "SchoolHistory", "NotesForVisitingFans",
  ]) {
    assert.match(page, new RegExp("school\\." + field));
  }
  assert.match(page, /<summary>More About This School<\/summary>/);
});

test("rival cards only render source-reviewed dossiers, with canonical opponent slugs", () => {
  const registry = read("lib/rivalries/verifiedPilots.ts");
  assert.match(page, /getPilotRivalriesForSchool\(slug\)/);
  assert.match(page, /opponentSlug/);
  assert.match(rivalries, /href=\{\`\/schools\/\$\{card\.opponentSlug\}\`\}/);
  assert.match(rivalries, /cards\.slice\(0, 3\)/);
  assert.match(rivalries, /cards\.slice\(3\)/);
  assert.match(rivalries, /card\.sources\.map/);
  assert.match(registry, /"brigham-young", "utah"/);
  assert.match(registry, /"alabama", "auburn"/);
  assert.match(registry, /byucougars\.com/);
  assert.match(registry, /auburntigers\.com/);
  assert.doesNotMatch(rivalries, /win.loss|win.losses|series.record|win.percent|scores/i);
});

test("rivalry top color bars name both schools with contrast-safe text and a linked opponent", () => {
  const start = rivalries.indexOf("<RivalrySchoolPanels schools=");
  const end = rivalries.indexOf('<div className={styles.cardBody}', start);
  const artwork = rivalries.slice(start, end);
  assert.ok(start >= 0 && end > start);
  assert.match(artwork, /card\.sourceSchoolName/);
  assert.match(artwork, /opponent\.name/);
  assert.doesNotMatch(artwork, /card\.sourceColorName|card\.opponentColorName|styles\.colorLabel|<small/);
  const panels = read("components/rivalries/RivalrySchoolPanels.tsx");
  assert.match(panels, /role="group"/);
  assert.match(panels, /readableTextOn\(/);
  assert.match(panels, /href=\{school\.href\}/);
  assert.match(artwork, /href: opponent\.externalUrl \?\? `\/schools\/\$\{opponent\.slug\}`/);
});

test("unverified rival color swatches fall back instead of being asserted as official", () => {
  assert.match(page, /isReviewedColorSelection\(palette\)/);
  assert.match(page, /isReviewedColorSelection\(profilePalette\)/);
});

test("only vetted rivalry stories are displayed; old unreviewed leads stay unpublished", () => {
  assert.match(page, /getPilotRivalriesForSchool\(slug\)/);
  assert.match(page, /getFullRivalryArticle\(rivalry\.id\)/);
  assert.doesNotMatch(page, /Additional Rivalry References|legacyRivalries/);
  assert.doesNotMatch(page, /\.from\("rivalries"\)/);
});

test("research branch cannot automatically deploy to production-linked Vercel Preview", () => {
  assert.equal(vercel.git.deploymentEnabled["feature/ctg-school-profile-four-sections-2026-12-01"], false);
});

test("both profile templates use the grouped nav ahead of identity, campus and sport content", () => {
  const expansion=read("app/schools/[slug]/ExpansionSchoolProfile.tsx");
  const ordered=["<SchoolProfileNavigation", 'id="school-colors-title"', "<SchoolNamesSection", 'id="school-experiences-heading"', 'id="school-off-campus"', "<BasketballSections", 'id="school-rivalries-title"'];
  const positions=ordered.map(marker=>expansion.indexOf(marker));
  assert.ok(positions.every(index=>index>0));
  assert.deepEqual(positions,[...positions].sort((a,b)=>a-b));
  for(const template of [page,expansion]){
    assert.match(template,/sports=\{basketball \? getSchoolSportSections/);
    assert.match(template,/names=\{nameFacts/);
    assert.doesNotMatch(template,/aria-label="Sports at this school"|aria-label="Explore campus and beyond"/);
  }
  const nav=read("app/schools/[slug]/SchoolProfileNavigation.tsx");
  assert.match(nav,/School & culture/);
  assert.match(nav,/Sports & rivalries/);
  assert.match(nav,/groups\.map/);
  assert.match(css,/\.navigationLinks a \{[^}]*min-height: 44px/);
});
