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
  assert.match(page,/Share a tradition, memory, or correction for private editorial review/);
  assert.match(page,/private editorial review/);
});
test("the photo option explains how to request an email invitation",()=>{
  assert.match(form,/title: "Have a photo to share\?", summary: "Tell us the story behind it/);
  assert.match(form,/kind === "photo" \? \(\s*<section className=\{styles\.photoNotice\}/);
  assert.match(form,/Share the story behind your photo/);
  assert.match(form,/I have photos I’d be willing to share/);
  assert.match(form,/we’ll email you an invitation with instructions/);
  assert.match(form,/setKind\("story"\)/);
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
