import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const origin = process.argv[2] ?? "http://127.0.0.1:3182";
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

const [home, directory, conferences] = await Promise.all(["/", "/schools", "/conferences"].map(getPage));
const conferenceRoutes = [...new Set(roster.map((school) => school.conference))];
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
    assert.ok(profile.includes(profiles[school.slug] ? "Athletic colors" : "Profile research in progress."), path);
  }));
}

assert.ok(conferencePages.get("big-sky").includes('href="/schools/uc-davis"'), "UC Davis football affiliate");
console.log(`Verified ${roster.length} school routes and links across ${conferencePages.size} conference pages. ${Object.keys(profiles).length} profiles have editorial data.`);
