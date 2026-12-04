/* eslint-disable @typescript-eslint/no-require-imports -- Node's native .cjs test runner uses CommonJS. */
const assert = require("node:assert/strict");
const test = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const entries = JSON.parse(fs.readFileSync(path.join(root, "lib/home/editorialFeatures.json"), "utf8"));
const palettes = JSON.parse(fs.readFileSync(path.join(root, "lib/verifiedSchoolColorPalettes.json"), "utf8"));
test("every spotlight school has independently verified primary and secondary colors", () => {
  assert.ok(entries.length >= 8);
  for (const item of entries) {
    assert.match(item.href, /^\/(schools|rivalries|experiences)\//);
    assert.ok(item.title && item.category && item.description);
    assert.ok(item.schools.length === 1 || item.schools.length === 2);
    if (item.category === "Great rivalries") assert.equal(item.schools.length, 2);
    for (const {slug,label} of item.schools) {
      assert.ok(label);
      const verified = palettes[slug]?.profile;
      assert.ok(verified, `Unreviewed school: ${slug}`);
      assert.match(verified.first.hex, /^#[0-9A-Fa-f]{6}$/);
      assert.match(verified.second.hex, /^#[0-9A-Fa-f]{6}$/);
      assert.notEqual(verified.first.hex.toLowerCase(), verified.second.hex.toLowerCase());
    }
  }
});