/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const { test } = require("node:test");

const page = readFileSync(resolve(__dirname, "../app/experiences/[slug]/page.tsx"), "utf8");
const styles = readFileSync(resolve(__dirname, "../app/experiences/[slug]/ExperiencePage.module.css"), "utf8");

test("database Experience manuscripts render paragraphs instead of a single wall of text", () => {
  assert.match(page, /!pilot\s*&&\s*storyText/);
  assert.match(page, /storyText\.split\(\/\\n\\s\*\\n\/\)/);
  assert.match(page, /storyParagraphs\.map/);
  assert.match(page, /<p key=\{index\}/);
  assert.match(styles, /\.prose\s+p\s*\{/);
});

test("existing photo-led BYU Experience pilot remains on its original story path", () => {
  assert.match(page, /pilot\?\.opening/);
  assert.match(page, /pilot\s*\?\s*\(/);
  assert.match(page, /pilot\.chapters\.map/);
  assert.match(page, /storyParagraphs\s*&&\s*storyParagraphs\.length\s*>\s*1/);
});

test("paragraph splitting preserves the original manuscript, without adding editorial metadata", () => {
  const manuscript = "A game-day welcome begins.\n\nThe crowd joins in.\n\nThe story continues.";
  const parts = manuscript.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean);
  assert.deepEqual(parts, [
    "A game-day welcome begins.",
    "The crowd joins in.",
    "The story continues.",
  ]);
  assert.equal(parts.join(" "), manuscript.replace(/\n\s*\n/g, " "));
});
