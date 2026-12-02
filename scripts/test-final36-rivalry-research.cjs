/* eslint-disable @typescript-eslint/no-require-imports -- Read-only Node CommonJS research QA. */
"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const base = "research/rivalries/all-schools/final-36/";
const dossier = read(base + "RESEARCH-DOSSIERS.md");
const index = read(base + "SCHOOL-COVERAGE-INDEX.md");
const colorDoc = read(base + "VERIFIED-COLOR-RESEARCH.md");
const initialRoster = read("research/rivalries/all-schools/COVERAGE-INDEX.md");
const registry = read("lib/rivalries/verifiedPilots.ts");
const allSlugs = new Set([...initialRoster.matchAll(/^\|[^|\n]+\|[^|\n]+\|\s*\x60([^\x60]+)\x60/gm)].map(m => m[1]));
const publishedSlugs = new Set([...registry.matchAll(/^  "([^"]+)": "([^"]+)",?$/gm)].map(m => m[1]));
const remaining = new Set([...allSlugs].filter(slug => !publishedSlugs.has(slug)));
const relationships = [...dossier.matchAll(/\*\*Research ID:\*\* \x60([^\x60]+)\x60 · \*\*Profiles:\*\* \x60([^\x60]+)\x60 \/ \x60([^\x60]+)\x60/g)].map(m => ({id: m[1], left: m[2], right: m[3]}));
const external = new Set(["uc-davis", "south-dakota-state"]);
const sections = (doc) => [...doc.matchAll(/^## ([^\n]+)\s*$/gm)].map(m => ({title:m[1].trim(),at:m.index,end:m.index+m[0].length}));
function sectionText(doc, predicate) {
  const ss = sections(doc);
  const i = ss.findIndex(x => predicate(x.title));
  assert.ok(i !== -1, "required section missing: " + doc.slice(0, 100));
  return doc.slice(ss[i].end, ss[i+1]?.at ?? doc.length).trim();
}
test("138 distinct roster schools and 36 without previous rivalry coverage", () => {
  assert.equal(allSlugs.size, 138);
  assert.equal(publishedSlugs.size, 102);
  assert.equal(remaining.size, 36);
});
test("27 unique relationship candidates cover all 36 missing profiles", () => {
  assert.equal(relationships.length, 27);
  assert.equal(new Set(relationships.map(r => r.id)).size, 27);
  const covered = new Set();
  for (const r of relationships) {
    assert.ok(allSlugs.has(r.left), "not in catalog: " + r.left);
    assert.ok(allSlugs.has(r.right) || external.has(r.right), "unexpected outside opponent: " + r.right);
    for (const slug of [r.left, r.right]) if (remaining.has(slug)) covered.add(slug);
    assert.ok(index.includes(r.id), "missing pair in index: " + r.id);
  }
  assert.deepEqual([...covered].sort(), [...remaining].sort());
});
test("two external opponents and three-academy exceptions remain flagged", () => {
  assert.ok(relationships.some(r => r.id==="sacstate-ucdavis" && r.right==="uc-davis"));
  assert.ok(relationships.some(r => r.id==="ndsu-sdsu" && r.right==="south-dakota-state"));
  assert.match(dossier, /three.school/i);
  assert.match(dossier, /Navy/);
  assert.match(index, /external|outside/i);
});
test("all 27 original 300-500-word manuscripts have two-card copy and sources", () => {
  const files = fs.readdirSync(path.join(root, base, "features")).filter(s => s.endsWith(".md"));
  assert.equal(files.length, 27);
  assert.deepEqual(files.map(s=>s.slice(0,-3)).sort(),relationships.map(r=>r.id).sort());
  for (const file of files) {
    const doc=read(base+"features/"+file);
    const feature=sectionText(doc, title=>/^Original\b/.test(title));
    const words=feature.split(/\s+/).filter(Boolean).length;
    assert.ok(words>=300 && words<=500, file+": "+words+" words");
    const card=sectionText(doc, title=>/card/i.test(title));
    const paragraphs=card.split(/\n+/).map(x=>x.trim()).filter(Boolean);
    assert.equal(paragraphs.length, 2, file+": card should have 2 paragraphs");
    assert.ok(paragraphs.every(x=>x.length>45),file+": card too brief");
    assert.match(doc,/https:\/\/[^\s)]+/,file+": no institutional source URL");
    assert.doesNotMatch(feature,/!\[|<img|<script/i,file+": embedded image or script");
  }
});
test("all 20 official new palette candidates cite university sources", () => {
  const body=colorDoc.split("## Individual brand-source cautions")[0];
  const rows=body.split("\n").filter(l=>l.startsWith("| \x60"));
  assert.equal(rows.length,20);
  const ids=[];
  for(const row of rows) {
    const m=row.match(/^\| \x60([^\x60]+)\x60 \| .+? \| \x60(#[0-9A-Fa-f]{6})\x60 \| .+? \| \x60(#[0-9A-Fa-f]{6})\x60 \| \[([^\]]+)\]\((https:\/\/[^)]+)\)/);
    assert.ok(m, "invalid palette row: "+row);
    ids.push(m[1]);
  }
  assert.equal(new Set(ids).size,20);
  assert.ok(ids.every(s=>remaining.has(s)),"color research added nonmissing school");
  assert.match(colorDoc,/UMass July 2026/);
});
test("deployment suppression active and research candidates not live", () => {
  assert.equal(JSON.parse(read("vercel.json")).git.deploymentEnabled["research/ctg-rivalries-remaining-36-2026-12-01"],false);
  assert.doesNotMatch(registry, /\btemple-rutgers\b/);
  assert.doesNotMatch(registry, /\bndsu-sdsu\b/);
});
