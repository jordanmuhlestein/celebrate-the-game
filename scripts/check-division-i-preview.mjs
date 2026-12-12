import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const options = process.argv.slice(2);
const origin = options.find((option) => !option.startsWith("--")) ?? "http://127.0.0.1:3182";
const roster = JSON.parse(await readFile(new URL("../lib/division-i/roster.json", import.meta.url)));
const profiles = JSON.parse(await readFile(new URL("../lib/division-i/profiles.json", import.meta.url)));

async function getPage(path) {
  const response = await fetch(new URL(path, origin));
  assert.equal(response.status, 200, path);
  return response.text();
}

assert.equal(roster.length, 222);
assert.equal(new Set(roster.map((school) => school.id)).size, 222);
assert.equal(new Set(roster.map((school) => school.slug)).size, 222);
assert.equal(roster.filter((school) => school.football === "fcs").length, 124);
assert.equal(roster.filter((school) => school.football === "none").length, 98);
assert.ok(Object.keys(profiles).every((slug) => roster.some((school) => school.slug === slug)));
if (options.includes("--require-complete")) {
  const missing = roster.filter((school) => !profiles[school.slug]).map((school) => school.slug);
  assert.equal(missing.length, 0, `Missing researched profiles: ${missing.join(", ")}`);
}


const [home, directory, conferences] = await Promise.all(["/", "/schools", "/conferences"].map(getPage));
const conferenceRoutes = new Set(roster.map((school) => school.conference));
for (const profile of Object.values(profiles)) {
  if (profile.footballConference) conferenceRoutes.add(profile.footballConference.slug);
}
const conferencePages = new Map();
for (const conference of conferenceRoutes) {
  const path = `/conferences/${conference}`;
  assert.ok(conferences.includes(`href="${path}"`), path);
  conferencePages.set(conference, await getPage(path));
}
for (let cursor = 0; cursor < roster.length; cursor += 8) {
  await Promise.all(roster.slice(cursor, cursor + 8).map(async (school) => {
    const path = `/schools/${school.slug}`;
    assert.ok(home.includes(school.slug), `Homepage search data: ${school.slug}`);
    assert.ok(directory.includes(`href="${path}"`), `School directory: ${path}`);
    assert.ok(conferencePages.get(school.conference).includes(`href="${path}"`), `Conference membership: ${path}`);
    const profile = await getPage(path);
    assert.ok(profile.includes(school.source), `NCAA source: ${path}`);
    const researched = profiles[school.slug];
    assert.ok(profile.includes(researched ? "The Colors We Wear" : "Profile research in progress."), path);
    assert.ok(profile.includes("school-colors-title"), `Color section: ${path}`);
    if (researched) assert.ok(profile.includes('aria-label="School Snapshot"'), `School snapshot: ${path}`);
    if (researched) {
      assert.ok(researched.intro && researched.sources.length >= 2 && researched.colors.length > 0, `Editorial fields: ${path}`);
      assert.ok(profile.includes(researched.enrollment.toLocaleString("en-US")), `Enrollment: ${path}`);
      for (const { name, hex } of researched.colors) {
        assert.ok(profile.includes(name), `Color name: ${path} ${name}`);
        if (hex) {
          assert.match(hex, /^#[0-9A-F]{6}$/i);
          assert.ok(profile.includes(hex), `Color HEX: ${path} ${hex}`);
        }
      }
      if (researched.footballConference) {
        const footballPage = conferencePages.get(researched.footballConference.slug);
        assert.ok(footballPage?.includes(`href="${path}"`), `Football affiliate: ${path}`);
      }
    }
  }));
}

console.log(`Verified ${roster.length} school routes and links across ${conferencePages.size} conference pages. ${Object.keys(profiles).length} profiles have editorial data.`);
