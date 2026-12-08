/* eslint-disable @typescript-eslint/no-require-imports */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

const milestonesPath="lib/conferences/siaaMilestones.ts";
const markupPath="app/conferences/history/SiaaMilestoneTimeline.tsx";
const historyPage="app/conferences/history/[slug]/page.tsx";
const dir="app/conferences/history/page.tsx";

test("SIAA history uses evidence-qualified milestones instead of invented member counts", () => {
  const data=fs.readFileSync(milestonesPath,"utf8");
  const markup=fs.readFileSync(markupPath,"utf8");
  const page=fs.readFileSync(historyPage,"utf8");
  const index=fs.readFileSync(dir,"utf8");
  assert.match(data, /NOT an event-sourced full-member register/);
  assert.match(markup, /not complete membership snapshots/);
  assert.doesNotMatch(markup, /getHistorySnapshot\s*\(/);
  assert.doesNotMatch(markup, /Conference membership in/);
  assert.match(page, /slug === "siaa"/);
  assert.match(index, /slug:"siaa"/);
});

test("Every SIAA milestone has a year, narrative and cited archival source", () => {
  const data=fs.readFileSync(milestonesPath,"utf8");
  const file=ts.createSourceFile(milestonesPath,data,ts.ScriptTarget.Latest,true);
  const declaration=file.statements
    .filter(ts.isVariableStatement)
    .flatMap(s=>s.declarationList.declarations)
    .find(d=>d.name.getText(file)==="siaaMilestones");
  assert.ok(declaration, "SIAA milestone collection must exist");
  assert.ok(ts.isArrayLiteralExpression(declaration.initializer));
  const milestones=declaration.initializer.elements;
  assert.ok(milestones.length>=10 && milestones.length<=20);
  let last=0;
  const field=(obj,key)=>obj.properties.find(p=>p.name?.getText(file)===key)?.initializer;
  for(const item of milestones) {
    assert.ok(ts.isObjectLiteralExpression(item));
    const year=Number(field(item,"year")?.getText(file));
    const title=field(item,"title");
    const description=field(item,"description");
    const sources=field(item,"sources");
    assert.ok(year>=1894 && year<=1942 && year>=last, `Year chronology must be monotonic: ${year}`);
    assert.ok(title && description, `${year} missing a title or description`);
    assert.ok(sources && ts.isArrayLiteralExpression(sources) && sources.elements.length>0, `${year} missing citation`);
    last=year;
  }
  assert.equal(Number(field(milestones[0],"year").getText(file)),1894);
  assert.equal(last,1942);
});

test("SIAA original history retains both official and historiographic date sources", () => {
  const source=fs.readFileSync(milestonesPath,"utf8");
  assert.match(source,/https:\/\/www\.secsports\.com\/history/);
  assert.match(source,/https:\/\/digital\.la84\.org\/digital\/api\/collection/);
  assert.match(source,/https:\/\/digital\.la84\.org\/digital\/collection/);
  assert.match(source,/December 22; historian Roger Saylor records December 21/);
});
