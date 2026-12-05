/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS regression fixture */
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const ts=require("typescript");

// Evaluate the same pure TypeScript module used by the dashboard; no duplicated sorting logic.
const source=fs.readFileSync(path.join(__dirname,"../lib/editor-queue.ts"),"utf8");
const compiled=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
const moduleObject={exports:{}};
vm.runInNewContext(compiled.outputText,{module:moduleObject,exports:moduleObject.exports,Date,Number},
  {filename:"editor-queue.js"});
const {filterAndSortQueue,queuePriorityLabel,isInbox}=moduleObject.exports;
const NOW=Date.parse("2026-12-04T18:00:00Z");
const daysAgo=n=>new Date(NOW-n*86400000).toISOString();
const fixture=[
  {id:"new-story",kind:"tradition",school_name:"BYU",title:"The Cougar March",status:"received",received_at:daysAgo(1)},
  {id:"correction",kind:"correction",school_name:"Oregon",title:"Correct a date",status:"received",received_at:daysAgo(2)},
  {id:"old",kind:"story",school_name:"Tulsa",title:"Band memories",status:"received",received_at:daysAgo(17)},
  {id:"ready",kind:"story",school_name:"Ohio State",title:"Buckeye stories",status:"ready_for_review",received_at:daysAgo(3)},
  {id:"research",kind:"story",school_name:"Utah",title:"Research stadium",status:"research",received_at:daysAgo(4)},
  {id:"info",kind:"tradition",school_name:"Duke",title:"Clarify tradition",status:"needs_information",received_at:daysAgo(5)},
  {id:"approved",kind:"story",school_name:"Boise State",title:"The blue",status:"approved_for_draft",received_at:daysAgo(6)},
  {id:"declined",kind:"story",school_name:"Arizona",title:"Not for CTG",status:"declined",received_at:daysAgo(7)}
];
const ids=entries=>Array.from(entries,x=>x.id);
test("recommended prioritizes aged item, correction and ready-to-review",()=>{
  assert.deepEqual(ids(filterAndSortQueue(fixture,"inbox","","recommended",NOW)),
    ["old","correction","ready","new-story"]);
});
test("oldest and newest override recommendations",()=>{
  assert.deepEqual(ids(filterAndSortQueue(fixture,"inbox","","oldest",NOW)),
    ["old","ready","correction","new-story"]);
  assert.deepEqual(ids(filterAndSortQueue(fixture,"inbox","","newest",NOW)),
    ["new-story","correction","ready","old"]);
});
test("follow-up and approved filter do not modify records",()=>{
  assert.deepEqual(ids(filterAndSortQueue(fixture,"follow_up","","recommended",NOW)),["info","research"]);
  assert.deepEqual(ids(filterAndSortQueue(fixture,"approved_for_draft","","recommended",NOW)),["approved"]);
  assert.equal(fixture.find(item=>item.id==="approved").status,"approved_for_draft");
});
test("search matches school, title and kind case-insensitively",()=>{
  assert.deepEqual(ids(filterAndSortQueue(fixture,"all","  oReGoN ","recommended",NOW)),["correction"]);
  assert.deepEqual(ids(filterAndSortQueue(fixture,"all","BLUE","recommended",NOW)),["approved"]);
  assert.deepEqual(ids(filterAndSortQueue(fixture,"all","CORRECTION","recommended",NOW)),["correction"]);
  assert.deepEqual(ids(filterAndSortQueue(fixture,"inbox","nonsense","recommended",NOW)),[]);
});
test("correction and aged-item labels are explainable",()=>{
  assert.equal(queuePriorityLabel(fixture[2],NOW),"Older item · prioritize");
  assert.equal(queuePriorityLabel(fixture[1],NOW),"Correction · review first");
  assert.equal(queuePriorityLabel(fixture[4],NOW),"");
  assert.equal(isInbox("ready_for_review"),true);
  assert.equal(isInbox("declined"),false);
});
test("age cutoff is inclusive at 14 days",()=>{
  const edge={id:"boundary",kind:"story",school_name:"Navy",title:"Midshipmen",status:"received",received_at:daysAgo(14)};
  assert.equal(queuePriorityLabel(edge,NOW),"Older item · prioritize");
  assert.equal(queuePriorityLabel({...edge,received_at:daysAgo(13)},NOW),"New submission");
});
test("sorting does not reorder original authorized queue",()=>{
  const before=ids(fixture);
  filterAndSortQueue(fixture,"all","","newest",NOW);
  assert.deepEqual(ids(fixture),before);
});
