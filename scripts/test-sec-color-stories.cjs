/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const ts = require("typescript");

const slugs = "alabama auburn florida georgia kentucky lsu ole-miss mississippi-state missouri south-carolina tennessee vanderbilt".split(" ");
const root = path.resolve(__dirname, "..");
const registry = readFileSync(path.join(root, "lib/schoolColorStories.tsx"), "utf8");
const palettes = JSON.parse(readFileSync(path.join(root, "lib/verifiedSchoolColorPalettes.json"), "utf8"));

test("all twelve independent SEC publication candidates are registered", () => {
  assert.equal(slugs.length, 12);
  assert.equal(new Set(slugs).size, 12);
  for (const slug of slugs) {
    const variable = slug.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()) + "ColorStory";
    assert.ok(registry.includes('import { ' + variable + ' } from "./colorStories/' + slug + '";'), "Missing story import " + slug);
    assert.ok(registry.includes("[" + variable + ".schoolSlug]: " + variable), "Missing story registration " + slug);
  }
});

for (const slug of slugs) {
  test(slug + " has well-formed, sourced, concise, historically qualified story content and matching profile colors", () => {
    const source = readFileSync(path.join(root, "lib/colorStories", slug + ".tsx"), "utf8");
    const ast = ts.createSourceFile(slug + ".tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    assert.equal(ast.parseDiagnostics.length, 0, slug + ": invalid TSX syntax");
    assert.ok(source.includes('schoolSlug: "' + slug + '"') || source.includes('schoolSlug:"' + slug + '"'), "Missing slug");
    assert.ok(source.includes("/schools/" + slug + "/colors"), "Missing story teaser");
    const paragraphs = [...source.matchAll(/\{\s*("(?:\\.|[^"\\])*")\s*\}\s*\{" "\}/g)].map(m => JSON.parse(m[1]));
    assert.ok(paragraphs.length >= 3, slug + ": too few paragraphs");
    const words = paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(words >= 300 && words <= 500, slug + ": " + words + " words is outside the 300-500-word target");
    const citations = [...source.matchAll(/<a href=("https?:\/\/[^"]+")>/g)].map(m => JSON.parse(m[1]));
    assert.ok(citations.length >= 5, slug + ": insufficient inline citations");
    for (const href of citations) assert.ok(source.includes('"href":"' + href + '"'), slug + ": missing bibliography source " + href);
    assert.ok(palettes[slug]?.profile && palettes[slug]?.story, slug + ": missing verified palette");
    assert.deepEqual(palettes[slug].profile, palettes[slug].story, slug + ": profile and article palette mismatch");
    for (const swatch of ["first", "second"]) {
      assert.match(palettes[slug].profile[swatch].hex, /^#[0-9a-f]{6}$/i);
      assert.ok(palettes[slug].profile[swatch].name.trim());
    }
  });
}
