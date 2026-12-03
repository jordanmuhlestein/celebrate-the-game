/* eslint-disable @typescript-eslint/no-require-imports -- Node regression test. */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const read = (p) => fs.readFileSync(path.resolve(__dirname, "..", p), "utf8");
const source = read("lib/rivalries/waveFivePairs.ts");
const body = source.match(/export const waveFiveRivalries: readonly RivalryPilot\[\] = ([\s\S]*?) as const;/);
assert.ok(body, "waveFiveRivalries must be a typed serializable list");
const pairs = JSON.parse(body[1]);
const features = JSON.parse(read("lib/rivalries/featuresWaveFive.json"));
const registry = read("lib/rivalries/verifiedPilots.ts");
const directory = read("app/rivalries/page.tsx");
const fixture = read("lib/preview/fixtures.ts");
const palettes = JSON.parse(read("lib/verifiedSchoolColorPalettes.json"));
const expected = {
  "governors-cup-kentucky-louisville":["kentucky","louisville"],
  "marshall-east-carolina":["marshall","east-carolina"],
  "battle-on-the-bayou":["louisiana","louisiana-monroe"],
  "valley-trophy-fresno-san-jose":["fresno-state","san-jose-state-"],
  "penn-state-syracuse":["penn-state","syracuse"],
  "battle-for-the-bones":["uab","memphis"],
  "georgia-grown-bowl":["georgia-state","georgia-southern"],
  "bedlam":["oklahoma-state","oklahoma"],
  "victory-bell-cincinnati-miami":["cincinnati","miami-(ohio)"],
  "golden-boot-arkansas-lsu":["arkansas","lsu"],
};
test("ten distinct Wave 5 full articles connect twenty canonical school endpoints", () => {
  assert.equal(pairs.length, 10);
  assert.equal(new Set(pairs.map(p=>p.id)).size, 10);
  assert.deepEqual(Object.keys(features).sort(), Object.keys(expected).sort());
  const covered = new Set();
  for (const [id,slugs] of Object.entries(expected)) {
    const pair = pairs.find(x=>x.id===id);
    assert.ok(pair, id);
    assert.deepEqual(pair.schools,slugs,id);
    for(const slug of slugs) {
      covered.add(slug);
      assert.ok(registry.includes('"'+slug+'":'),"unregistered "+slug);
      assert.ok(fixture.includes('slug: "'+slug+'"')||fixture.includes('slug:"'+slug+'"'),"missing school fixture "+slug);
    }
  }
  assert.equal(covered.size,20);
  assert.match(registry, /\.\.\.waveFourRivalries, \.\.\.waveFiveRivalries/);
  assert.match(read("lib/rivalries/fullArticles.ts"), /\.\.\.featuresWaveFive/);
});
test("all Wave 5 original articles are 300–500 words and preserve institutional citations",()=>{
  for(const pair of pairs){
    assert.equal(pair.paragraphs.length,2,pair.id);
    assert.ok(pair.backgroundNote.length>=50,pair.id);
    assert.ok(pair.sources.length>=2,pair.id);
    assert.ok(pair.sources.every(x=>x.href.startsWith("https://")),pair.id);
    assert.ok(["Active","Intermittent","Historic"].includes(pair.status),pair.id);
    const paras=features[pair.id];
    assert.ok(Array.isArray(paras)&&paras.length>=7,pair.id);
    const n=paras.join(" ").trim().split(/\s+/).length;
    assert.ok(n>=300&&n<=500,pair.id+"="+n);
    assert.doesNotMatch(paras.join(" "), /<script|<img|!\[|\*\*/i,pair.id);
  }
});
test("publication caveats protect tragedy, schedules and distinct trophy origins",()=>{
  const get=id=>pairs.find(p=>p.id===id);
  assert.match(get("marshall-east-carolina").backgroundNote,/2020.*canceled/i);
  assert.match(get("penn-state-syracuse").backgroundNote,/2027/);
  assert.equal(get("penn-state-syracuse").status,"Intermittent");
  assert.match(get("bedlam").backgroundNote,/2023/);
  assert.match(get("bedlam").backgroundNote,/future/i);
  assert.match(get("victory-bell-cincinnati-miami").backgroundNote,/no future/i);
  assert.match(get("golden-boot-arkansas-lsu").backgroundNote,/1901/);
  assert.match(get("georgia-grown-bowl").backgroundNote,/2024/);
  assert.match(get("valley-trophy-fresno-san-jose").backgroundNote,/2027.*2035/);
  assert.match(get("valley-trophy-fresno-san-jose").backgroundNote,/2029/);
  assert.equal(get("valley-trophy-fresno-san-jose").status,"Intermittent");
});
test("new source-linked palette values use founder-approved Army athletics colors",()=>{
  const checks={"louisville":"#AD0000","marshall":"#00AC3E","east-carolina":"#592A8A","louisiana-monroe":"#840029","fresno-state":"#C41230","san-jose-state-":"#0055A2","uab":"#1A5632","memphis":"#00498F","georgia-state":"#0039A6","arkansas":"#9D2235"};
  for(const [slug,hex] of Object.entries(checks)){
    assert.equal(palettes[slug]?.profile?.first?.hex,hex,slug);
    assert.ok(palettes[slug].profile.source.href.startsWith("https://"));
  }
  assert.deepEqual([palettes.army.profile.first.hex,palettes.army.profile.second.hex],["#000000","#D4BF91"]);
  assert.equal(palettes.army.profile.additionalColors[0].hex,"#B2B4B3");
  assert.equal(palettes.army.profile.source.authority,"secondary");
  assert.equal(palettes.tulsa.profile.first.hex,"#003595");
});
test("Wave 5 discovery stays read-only and previous forty stories remain available",()=>{
  const interactive = read("app/rivalries/RivalryDirectory.tsx");
  assert.match(registry,/\.\.\.waveFiveRivalries/);
  assert.match(directory,/allVerifiedRivalries\.filter/);
  assert.match(directory,/getFullRivalryArticle/);
  assert.match(interactive,/results\.map/);
  assert.match(interactive,/href=\{\`\/rivalries\/\$\{entry\.id\}\`\}/);
  assert.doesNotMatch(directory,/earlierSnapshots\.map/);
  assert.doesNotMatch(directory,/<Image|<img|\.insert\(|\.update\(/);
  assert.equal(JSON.parse(read("vercel.json")).git.deploymentEnabled["feature/ctg-rivalry-wave5-2026-12-01"],false);
});
