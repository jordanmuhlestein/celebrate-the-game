/* eslint-disable @typescript-eslint/no-require-imports */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

const source = path => fs.readFileSync(path, "utf8");
const visual = source("lib/conferences/conferenceSchoolVisuals.ts");
const accent = source("components/conferences/SchoolColorAccent.tsx");
const accentCss = source("components/conferences/SchoolColorAccent.module.css");
const timelineCss = source("app/conferences/[slug]/ConferenceTimeline.module.css");
const rosterCss = source("app/conferences/[slug]/ConferencePilotPage.module.css");

test("Balanced Option C uses the agreed 12px primary and 6px secondary treatments", () => {
  assert.match(accentCss, /width:\s*12px/);
  assert.match(accentCss, /background:\s*var\(--school-ink/);
  assert.match(timelineCss, /inset 0 -6px 0 var\(--school-accent\)/);
  assert.match(rosterCss, /inset 0 -6px 0 var\(--school-accent/);
  assert.match(timelineCss, /background:var\(--school-wash/);
  assert.match(rosterCss, /background: var\(--school-wash/);
  assert.match(visual, /weightPrimary = 0\.075/);
  assert.match(visual, /weightSecondary = 0\.035/);
});

test("All conference school cards share the same color source and accent", () => {
  for (const path of [
    "app/conferences/[slug]/ConferenceTimeline.tsx",
    "app/conferences/history/SiaaMilestoneTimeline.tsx",
    "app/conferences/history/DixieMilestoneTimeline.tsx",
    "app/conferences/[slug]/ConferencePilotPage.tsx",
  ]) {
    const code = source(path);
    assert.match(code, /getConferenceSchoolAppearance/,`${path}: shared school wash`);
    assert.match(code, /<SchoolColorAccent/,`${path}: consistent primary-color stripe`);
    assert.match(code, /hasApprovedLogo/,`${path}: logo-ready spacing`);
  }
  assert.match(visual, /historySchoolColors\[schoolId\]/);
  assert.match(visual, /schoolIdFromConferenceHref/);
});

test("The licensed-logo feature is dormant until actual rights are recorded", () => {
  const registry = source("lib/schoolIdentity.ts");
  assert.match(registry, /approvedSchoolLogos:[^=]+= Object\.freeze\(\{\}\)/);
  assert.match(registry, /licenseReference: string/);
  assert.match(visual, /approvedSchoolLogos as approvedConferenceSchoolLogos/);
  assert.match(accent, /getApprovedSchoolLogo\(schoolId, "conference"\)/);
  assert.match(accent, /alt=""/);
  assert.match(accentCss, /width:\s*64px/);
  assert.match(timelineCss, /\.schoolWithLogo/);
  assert.match(rosterCss, /\.memberWithLogo/);
});

test("School card labels remain readable and New badges retain their identity", () => {
  assert.match(timelineCss, /color:#253f41/);
  assert.match(timelineCss, /\.schoolNew\{border-color:/);
  assert.doesNotMatch(timelineCss, /\.schoolNew\{background:/);
  assert.match(timelineCss, /\.newTag/);
  assert.match(timelineCss, /:focus-visible/);
  assert.match(rosterCss, /:focus-within/);
});
