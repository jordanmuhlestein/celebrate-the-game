/* eslint-disable @typescript-eslint/no-require-imports */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

test("Big 12 keeps the established conference colors in the directory", () => {
  const source = fs.readFileSync("lib/conferences/conferenceStoryExtensions.ts", "utf8");
  const start = source.indexOf('  "big-12": {');
  const end = source.indexOf("\n  sec: {", start);
  assert.ok(start >= 0 && end > start, "Big 12 conference definition must exist");
  const big12 = source.slice(start, end);
  assert.match(big12, /colors:\s*\{\s*primary:\s*"#C41230",\s*secondary:\s*"#FFFFFF"\s*\}/);
  assert.doesNotMatch(big12, /^\s*colors:\s*null/m);
  assert.match(big12, /colorsVerified:\s*false/, "Do not claim a certified current hex specification");
  assert.match(big12, /member.school.s colors|member-school colors|member school's colors/i,
    "Explain the school-specific treatment within Big 12 branding");
});

test("Directory still uses active pilot colors instead of fallback beige", () => {
  const source = fs.readFileSync("app/conferences/ConferencesDirectory.tsx", "utf8");
  assert.match(source, /const hasPilotColors = pilot \? pilot\.colors != null : true;/);
  assert.match(source, /backgroundColor: first/);
  assert.match(source, /className=\{styles\.cardRail\}/);
});
