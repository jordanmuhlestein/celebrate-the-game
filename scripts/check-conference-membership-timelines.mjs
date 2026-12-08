/* Validate historical timelines as event-sourced rosters. Does not independently
   establish historical truth; editorial source review remains required. */
import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

const path = "lib/conferences/membershipHistory.ts";
const ast = ts.createSourceFile(path, fs.readFileSync(path, "utf8"), ts.ScriptTarget.Latest, true);
const name = (node) => node?.name?.text ?? node?.name?.getText(ast)?.replace(/^["']|["']$/g, "");
const field = (object, key) => object?.properties?.find((entry) => name(entry) === key)?.initializer;
const str = (node) => (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) ? node.text : undefined;
const arr = (node) => node && ts.isArrayLiteralExpression(node) ? node.elements : [];
let histories;
for (const st of ast.statements) {
  if (!ts.isVariableStatement(st)) continue;
  const v = st.declarationList.declarations.find((entry) => entry.name.getText(ast) === "conferenceHistories");
  if (v && ts.isObjectLiteralExpression(v.initializer)) histories=v.initializer;
}
assert.ok(histories, "conferenceHistories must exist");
const expectLast = {"big-ten":18,acc:18,sec:16,"big-12":16,"pac-12":9,"mountain-west":10,cusa:10,mac:12,aac:13,"sun-belt":14,pcc:0,swc:0,wac:9,"big-east":11,"big-eight":0,"southern-conference":11,"missouri-valley":11};
let checked = 0, changeCount = 0;
for (const item of histories.properties) {
  const slug=name(item), obj=item.initializer;
  assert.ok(ts.isObjectLiteralExpression(obj), `${slug}: record must be an object`);
  const events=arr(field(obj,"events"));
  assert.ok(events.length, `${slug}: no events`);
  const roster=new Set();
  let lastYear=0;
  for (const [index,event] of events.entries()){
    assert.ok(ts.isObjectLiteralExpression(event),`${slug} event ${index}: object required`);
    const year=Number(field(event,"year")?.getText(ast));
    assert.ok(year >= lastYear,`${slug}: event years out of order at ${year}`);
    lastYear=year;
    const source=field(event,"source");
    assert.ok(source && (ts.isObjectLiteralExpression(source) || ts.isIdentifier(source) || ts.isCallExpression(source)),`${slug} ${year}: citation missing`);
    if (ts.isObjectLiteralExpression(source)) {
      assert.match(str(field(source,"url"))??"",/^https:\/\//,`${slug} ${year}: source must be a URL`);
    } else if (ts.isCallExpression(source)) {
      assert.match(str(source.arguments[1])??"",/^https:\/\//,`${slug} ${year}: source must be a URL`);
    }
    for(const entry of arr(field(event,"removed"))){
      const id=str(field(entry,"id"));
      assert.ok(id && roster.has(id),`${slug} ${year}: cannot remove ${id} (not currently a member)`);
      roster.delete(id);
    }
    for(const entry of arr(field(event,"added"))){
      const id=ts.isCallExpression(entry)?str(entry.arguments[0]):undefined;
      assert.ok(id && !roster.has(id),`${slug} ${year}: duplicate or invalid add ${id}`);
      roster.add(id);
    }
    changeCount++;
  }
  if(expectLast[slug] != null) assert.equal(roster.size,expectLast[slug],`${slug}: last snapshot does not match 2026 published full membership`);
  checked++;
  console.log(`${slug}: ${events.length} dated events, ${roster.size} final members`);
}
assert.equal(checked,Object.keys(expectLast).length,"All staged active and archival histories should be covered");
console.log(`Validated ${changeCount} dated events across ${checked} conference timelines.`);
