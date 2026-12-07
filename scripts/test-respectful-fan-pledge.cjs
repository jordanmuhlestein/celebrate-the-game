const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("the official pledge preserves all four approved sentences without extra pledge text", () => {
  const component = read("app/pledge/PledgeExperience.tsx");
  const exact = [
    "I pledge to cheer for the teams I love and welcome every fan.",
    "In victory or defeat, I will treat opponents and officials with kindness and respect.",
    "I will honor what makes each team special.",
    "I will celebrate the game.",
  ];
  for (const sentence of exact) assert.ok(component.includes('"' + sentence + '"'), sentence);
  const pledgeMatch = component.match(/const pledge = \[([\s\S]*?)\] as const;/);
  assert.ok(pledgeMatch, "pledge declaration");
  const quotedSentences = [...pledgeMatch[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(quotedSentences, exact);
  assert.equal(exact.join(" ").trim().split(/\s+/).length, 40);
});
test("the prototype is explicitly non-recording and does not import live backend clients", () => {
  const component = read("app/pledge/PledgeExperience.tsx");
  assert.match(component, /setPreviewConfirmed\(true\)/);
  assert.match(component, /does not record a pledge/);
  assert.match(component, /No pledge was recorded/);
  assert.doesNotMatch(component, /fetch\(|supabase|createClient|\.insert\(|localStorage|sessionStorage/);
});
test("the pledge has accessible page title and visible keyboard focus", () => {
  const page = read("app/pledge/page.tsx");
  const component = read("app/pledge/PledgeExperience.tsx");
  const css = read("app/pledge/PledgeExperience.module.css");
  assert.match(page, /PledgeExperience/);
  assert.match(component, /<h1/);
  assert.match(component, /aria-live="polite"/);
  assert.match(css, /:focus-visible/);
});
