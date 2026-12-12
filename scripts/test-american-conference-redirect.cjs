/* eslint-disable @typescript-eslint/no-require-imports */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

test("American Conference name URLs redirect permanently to the AAC canonical page", () => {
  const config = fs.readFileSync("next.config.ts", "utf8");
  const namedAliases = [
    "/conferences/american",
    "/conferences/american-conference",
    "/conferences/american-athletic-conference",
  ];
  for (const alias of namedAliases) {
    const encoded = alias.replace(/[.*+?^$\{\}()|[\]\\]/g, "\\$&");
    assert.match(config, new RegExp(
      `source:\\s*"${encoded}",\\s*destination:\\s*"\\/conferences\\/aac",\\s*permanent:\\s*true`
    ), `Expected a permanent redirect for ${alias}`);
  }
});

test("AAC remains the canonical conference slug and renders the real guide", () => {
  const pilot = fs.readFileSync("lib/conferences/pilotMemberships.ts", "utf8");
  const page = fs.readFileSync("app/conferences/[slug]/page.tsx", "utf8");
  assert.match(pilot, /aac:\s*\{\s*slug:\s*"aac"/);
  assert.match(pilot, /name:\s*"American Conference"/);
  assert.match(page, /getConferencePilot\(slug\)/);
  assert.match(page, /if \(pilot\)\s*\{[\s\S]*?return <ConferencePilotPage conference=\{\{\s*\.\.\.pilot,\s*fullMembers: linkMembers\(pilot\.fullMembers\)/);
});
