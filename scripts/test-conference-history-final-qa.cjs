/* eslint-disable @typescript-eslint/no-require-imports */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

const read = path => fs.readFileSync(path, "utf8");
const siaa = read("lib/conferences/siaaMilestones.ts");
const source = read("lib/conferences/membershipHistory.ts");
const timeline = read("app/conferences/[slug]/ConferenceTimeline.tsx");
const css = read("app/conferences/[slug]/ConferenceTimeline.module.css");

test("1921 Southern Conference founders are all 14 charter institutions from the SIAA", () => {
  const start = siaa.indexOf('title:"Fourteen SIAA schools establish the Southern Conference"');
  const end = siaa.indexOf("year:1922", start);
  assert.ok(start >= 0 && end > start, "SIAA 1921 founding event must be present");
  const event = siaa.slice(start, end);
  const ids = [...event.matchAll(/school\("([^"]+)"/g)].map(match => match[1]);
  const expected = [
    "alabama", "auburn", "clemson", "georgia", "georgia-institute-of-technology",
    "kentucky", "maryland", "mississippi-state", "north-carolina",
    "north-carolina-state", "tennessee", "virginia", "virginia-tech",
    "washington-and-lee"
  ];
  assert.deepEqual([...ids].sort(), [...expected].sort());
  assert.match(event, /fourteen of the SIAA's thirty member institutions/i);
  assert.doesNotMatch(event, /Eight came from the SIAA|outside the SIAA/);
});

test("Archived conferences retain their final member schools as a pre-closure list", () => {
  assert.match(timeline, /\["pcc", "swc", "big-eight"\]/);
  assert.match(timeline, /const closedThisYear=roster.length===0/);
  assert.match(timeline, /getHistorySnapshot\(history,index-1\)/);
  assert.match(timeline, /Final members before the conference closed/);
  assert.match(timeline, /Conference concluded/);
  assert.doesNotMatch(timeline, /from the beginning to today/);
});

test("Conference carousel is accessible on small screens and honors reduced motion", () => {
  for (const file of [
    "app/conferences/[slug]/ConferenceTimeline.tsx",
    "app/conferences/history/SiaaMilestoneTimeline.tsx",
    "app/conferences/history/DixieMilestoneTimeline.tsx"
  ]) {
    const view = read(file);
    assert.match(view, /prefers-reduced-motion: reduce/, file);
    assert.match(view, /setPointerCapture/, file);
    assert.match(view, /releasePointerCapture/, file);
    assert.match(view, /aria-label/, file);
  }
  assert.match(css, /\.controls button\{height:44px;width:44px\}/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)/);
});

test("Conference transfer labels use the destination's name at the time of the move", () => {
  assert.match(timeline, /Pac-10 \(later Pac-12\)/);
  assert.match(timeline, /Pac-8 \(later Pac-12\)/);
  assert.match(timeline, /Western Athletic Conference \(now UAC\)/);
  assert.match(timeline, /Colonial Athletic Association \(now Coastal\)/);
  assert.match(timeline, /American Athletic Conference/);
  assert.match(timeline, /year=\{event\.year\}/);
});

test("Historical transfer destinations resolve to a valid conference path or official league", () => {
  const destinations = new Set([...source.matchAll(/\bto:"([^"]+)"/g)].map(x=>x[1]));
  const current = new Set(["aac","acc","big-12","big-ten","cusa","mac","mountain-west","pac-12","sec","sun-belt"]);
  const archive = new Set(["wac","big-eight","big-east","missouri-valley","southern-conference","pcc","swc"]);
  const external = new Set(["a10","caa","horizon"]);
  for (const slug of destinations) {
    assert.ok(current.has(slug)||archive.has(slug)||external.has(slug),`Unknown conference: ${slug}`);
    assert.match(timeline, new RegExp(`(?:["']|\\b)${slug}(?:["']|\\b)`));
  }
  assert.match(timeline,/\/conferences\/history\/\$\{slug\}/);
});
