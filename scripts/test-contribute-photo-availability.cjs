/* eslint-disable @typescript-eslint/no-require-imports -- CTG source-boundary regression */
"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const fs = require("node:fs");
const path = require("node:path");

const form = fs.readFileSync(path.resolve(__dirname,"../app/contribute/ContributionPreviewForm.tsx"),"utf8");
const page = fs.readFileSync(path.resolve(__dirname,"../app/contribute/page.tsx"),"utf8");
const css = fs.readFileSync(path.resolve(__dirname,"../app/contribute/Contribute.module.css"),"utf8");

test("the live Contribute banner describes exactly what is open",()=>{
  assert.match(page,/Stories and corrections are open/);
  assert.match(page,/Photograph uploads are not open yet/);
  assert.match(page,/private editorial review/);
});
test("selecting photographs explains the staged status instead of presenting an inert text form",()=>{
  assert.match(form,/title: "A photograph", summary: "Not accepting photo files yet/);
  assert.match(form,/kind === "photo" \? \(\s*<section className=\{styles\.photoNotice\}/);
  assert.match(form,/Photograph submissions are not open yet/);
  assert.match(form,/there is no photo upload/i);
  assert.match(form,/Stories and corrections are open now/);
  assert.match(form,/setKind\("story"\)/);
  assert.match(form,/setKind\("correction"\)/);
  const photoSection = form.indexOf('kind === "photo" ? (');
  const textFields = form.indexOf('<div className={styles.formBody}>',photoSection);
  assert.ok(photoSection>=0 && textFields>photoSection,"photo info must precede the open text form");
  assert.match(form.slice(photoSection,textFields),/\) : \(\s*<>/);
  assert.doesNotMatch(form.slice(photoSection,textFields),/type="file"/);
});
test("the existing submission route still rejects photo payloads",()=>{
  assert.match(form,/if \(!intakeEnabled \|\| kind === "photo" \|\| busy\) return;/);
  assert.match(form,/fetch\("\/api\/contribute"/);
  assert.match(form,/kind === "correction"/);
  assert.doesNotMatch(form,/grant website-use permission separately from optional social/i);
  assert.doesNotMatch(form,/Photos coming later/);
});
test("mobile photo availability is readable with actionable buttons",()=>{
  assert.match(css,/\.photoActions\{display:flex;flex-wrap:wrap/);
  assert.match(css,/\.photoActions button:focus-visible/);
  assert.match(css,/@media\(max-width:650px\)\{\.photoNotice/);
});
