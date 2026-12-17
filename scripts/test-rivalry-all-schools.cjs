/* eslint-disable @typescript-eslint/no-require-imports -- Node regression tests. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname,"..");
const read = (p) => fs.readFileSync(path.join(root,p),"utf8");
const names = ["verifiedPilots.ts","expandedPairs.ts","waveOnePairs.ts","waveTwoPairs.ts","waveThreePairs.ts","waveFourPairs.ts","waveFivePairs.ts"];
const source = names.map((n) => read("lib/rivalries/"+n));
const registry = source[0];
const publishedSlugs = registry.split("export const pilotSchools:")[1].split("};")[0];
const schoolSlugs = [...publishedSlugs.matchAll(/^\s*"([^"]+)":/gm)].map((m) => m[1]);
const newParts = ["A","B"];
const newFeatures = newParts.map((p) => JSON.parse(read("lib/rivalries/featuresFinal36"+p+".json")));
const newPairs = newParts.flatMap((part) => {
  const s=read("lib/rivalries/final36Pairs"+part+".ts");
  return JSON.parse(s.slice(s.indexOf("= [")+2).trim().replace(/;\s*$/,""));
});
const priorPairSlugs = source.flatMap((s) => [...s.matchAll(/["']?schools["']?\s*:\s*\[\s*"([^"]+)"\s*,\s*"([^"]+)"\s*\]/g)]
  .flatMap((m) => [m[1],m[2]]));
const allRivalrySchoolSlugs = new Set([...priorPairSlugs,...newPairs.flatMap((p) => p.schools)]);
const outside = new Set(["uc-davis","south-dakota-state"]);

test("27 full-length final-36 stories are sourced and meet CTG length/format standards", () => {
  assert.deepEqual(newFeatures.map((o) => Object.keys(o).length), [14,13]);
  assert.equal(newPairs.length,27);
  assert.equal(new Set(newPairs.map((p)=>p.id)).size,27);
  const features=Object.assign({},...newFeatures);
  for(const item of newPairs){
    assert.ok(features[item.id], item.id+" missing feature");
    const paragraphs=features[item.id];
    assert.ok(Array.isArray(paragraphs) && paragraphs.length>=5, item.id);
    const words=paragraphs.join(" ").trim().split(/\s+/).length;
    assert.ok(words>=300 && words<=500,item.id+" "+words);
    assert.equal(item.paragraphs.length,2,item.id+" reciprocal cards");
    assert.ok(item.sources.length>=1 && item.sources.every((src)=>src.href.startsWith("https://")),item.id+" sources");
    assert.ok(item.schools.length>=2 && item.schools.length<=3,item.id+" participants");
  }
});

test("all 138 canonical schools have at least one reviewed rivalry relationship", () => {
  assert.equal(schoolSlugs.length,138);
  assert.equal(new Set(schoolSlugs).size,138);
  const missing=schoolSlugs.filter((s)=>!allRivalrySchoolSlugs.has(s));
  assert.deepEqual(missing,[]);
  assert.deepEqual([...allRivalrySchoolSlugs].filter((s)=>!schoolSlugs.includes(s)).sort(),[...outside].sort());
});

test("the Commander-in-Chief's Trophy contains three academies; outside opponents use real links", () => {
  assert.deepEqual(newPairs.find((p)=>p.id==="airforce-academies").schools,["air-force","army","navy"]);
  assert.deepEqual(newPairs.find((p)=>p.id==="ndsu-sdsu").schools,["north-dakota-state","south-dakota-state"]);
  assert.deepEqual(newPairs.find((p)=>p.id==="sacstate-ucdavis").schools,["sacramento-state","uc-davis"]);
  assert.match(registry,/externalRivalrySchools/);
  assert.match(registry,/"south-dakota-state": "south-dakota-state-university"/);
  assert.match(registry,/https:\/\/hiloathletics\.com\//);
  assert.doesNotMatch(registry.split("export const externalRivalrySchools:")[1].split("};")[0],/uc-davis|xavier|south-dakota-state/);
  const article=read("app/rivalries/[id]/page.tsx");
  const card=read("app/schools/[slug]/SchoolRivalriesSection.tsx");
  assert.match(article,/schools\.length === 3/);
  assert.match(article,/school\.externalUrl/);
  assert.match(card,/opponent\.externalUrl/);
  assert.match(card,/opponent\.color/);
  assert.match(read("components/rivalries/RivalrySchoolPanels.tsx"),/schools\.length > 2/);
  assert.match(read("vercel.json"),/feature\/ctg-rivalries-all-138-integration-2026-12-01/);
});

test("canonical full article registry imports all 27 and legacy 50 features", () => {
 const f=read("lib/rivalries/fullArticles.ts");
 assert.match(f,/\.\.\.featuresFinal36A/);
 assert.match(f,/\.\.\.featuresFinal36B/);
 for(const wave of ["One","Two","Three","Four","Five"]) assert.ok(f.includes("...featuresWave"+wave));
});
