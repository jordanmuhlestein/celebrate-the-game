/* eslint-disable @typescript-eslint/no-require-imports */
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const ts=require("typescript");

const path="lib/conferences/dixieMilestones.ts";
const source=fs.readFileSync(path,"utf8");
const tree=ts.createSourceFile(path,source,ts.ScriptTarget.Latest,true);
const prop=(o,key)=>o.properties.find(x=>x.name?.getText(tree).replace(/["']/g,"")===key)?.initializer;
const literal=v=>ts.isStringLiteral(v)?v.text:undefined;
const decl=tree.statements.filter(ts.isVariableStatement).flatMap(s=>s.declarationList.declarations)
 .find(d=>d.name.getText(tree)==="dixieHistories");
const collection=decl?.initializer;
const histories=ts.isObjectLiteralExpression(collection) ? collection : null;
const historyOf=slug=>histories?.properties.find(p=>p.name.getText(tree).replace(/["']/g,"")===slug)?.initializer;
const eventsOf=slug=>prop(historyOf(slug),"events")?.elements;

test("The two historical Dixie conferences remain separate organizations",()=>{
  assert.ok(histories,"Historical league data must be present");
  const first=historyOf("dixie-1930"),second=historyOf("dixie-1948");
  assert.ok(first&&second,"Both separate identities must exist");
  assert.match(source,/distinct from the new Dixie Conference founded in 1948/);
  assert.match(source,/should not be treated as uninterrupted continuity/);
  assert.equal(Number(prop(eventsOf("dixie-1930")[0],"year")?.getText(tree)),1930);
  assert.equal(Number(prop(eventsOf("dixie-1948")[0],"year")?.getText(tree)),1948);
});

test("Milestones carry sources, have monotonic dates, and do not fabricate complete annual rosters",()=>{
  for(const slug of ["dixie-1930","dixie-1948"]){
    const events=eventsOf(slug);
    assert.ok(events?.length>=5,`${slug} requires a substantive chronology`);
    let prior=0;
    for(const event of events){
      const year=Number(prop(event,"year")?.getText(tree));
      assert.ok(year>=prior,`${slug}: out-of-order event ${year}`);
      const sources=prop(event,"sources");
      assert.ok(sources&&ts.isArrayLiteralExpression(sources)&&sources.elements.length>0,
        `${slug}: ${year} missing sources`);
      assert.ok(prop(event,"title")&&prop(event,"note"),`${slug}: ${year} missing narrative`);
      prior=year;
    }
  }
  const ui=fs.readFileSync("app/conferences/history/DixieMilestoneTimeline.tsx","utf8");
  assert.doesNotMatch(ui,/getHistorySnapshot|Conference membership in|full member count/);
  assert.match(ui,/not an invented complete membership count/);
});

test("1948 nine-school charter is labeled separately from selective later school lists",()=>{
  const founding=eventsOf("dixie-1948")[0];
  const schools=prop(founding,"schools")?.elements;
  assert.equal(schools?.length,9);
  assert.match(literal(prop(founding,"schoolsLabel")),/Nine founding institutions/);
  assert.match(literal(prop(founding,"note")),/nine institutions/);
  const page=fs.readFileSync("app/conferences/history/[slug]/page.tsx","utf8");
  assert.match(page,/dixie-1930/);
  assert.match(page,/dixie-1948/);
  const dir=fs.readFileSync("app/conferences/history/page.tsx","utf8");
  assert.match(dir,/Dixie Conference · First era/);
  assert.match(dir,/Dixie Conference · Second era/);
});
