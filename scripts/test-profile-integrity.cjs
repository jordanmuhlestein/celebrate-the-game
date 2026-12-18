/* eslint-disable @typescript-eslint/no-require-imports -- Isolated Node test worker. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
const Module = require("node:module");
const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root,file), "utf8");
process.env.CTG_PREVIEW_FIXTURES = "1";
const resolve = Module._resolveFilename;
Module._resolveFilename = function(id, ...args) {
  return resolve.call(this, id.startsWith("@/") ? path.join(root,id.slice(2)) : id, ...args);
};
require.extensions[".ts"] = (mod,file) => mod._compile(ts.transpileModule(fs.readFileSync(file,"utf8"),{
  compilerOptions:{module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2022, esModuleInterop:true}
}).outputText,file);

const {getExpansionSchools, expansionDirectorySchool} = require("../lib/division-i/catalog");
const {pledgeSchoolCatalog} = require("../lib/pledge/schoolCatalog");
const {hasBasketballCoverage} = require("../lib/basketball/pilot");
const {teamRivalries} = require("../lib/basketball/lineup");
const {allVerifiedRivalries, getPilotRivalriesForSchool, externalRivalrySchools} = require("../lib/rivalries/verifiedPilots");
const {getFullRivalryArticle} = require("../lib/rivalries/fullArticles");
const {getConferencePilot} = require("../lib/conferences/pilotMemberships");
const {getDivisionIFieldGuide,divisionIFieldGuideSlugs} = require("../lib/conferences/divisionIFieldGuides");
const {splitMemberships, directoryMemberships} = require("../lib/conferences/sportMemberships");
const {getSchoolConferences} = require("../lib/schoolDirectory");
const expansion = getExpansionSchools();
const schools = new Set([...expansion, ...pledgeSchoolCatalog].map(s=>s.slug).concat("gonzaga"));

test("published rivalry participants resolve to profiles with return paths or a documented external opponent",()=>{
  const external = new Set();
  for(const {id,schools:participants} of allVerifiedRivalries){
    if(!getFullRivalryArticle(id)) continue;
    for(const slug of participants){
      if(!schools.has(slug)){
        assert.ok(externalRivalrySchools[slug]?.url, id+" "+slug);
        external.add(slug);
      } else {
        assert.ok(!externalRivalrySchools[slug], slug);
        assert.ok(getPilotRivalriesForSchool(slug).some(x=>x.rivalry.id===id), id+" "+slug);
      }
    }
  }
  assert.deepEqual([...external],["hawaii-hilo"]);
  assert.match(read("app/schools/[slug]/ExpansionSchoolProfile.tsx"),/getPilotRivalriesForSchool\(slug\)/);
});

test("conference rosters match profile and basketball filters, including football affiliates",()=>{
  const roster = key => {
    const group = getConferencePilot(key) ?? getDivisionIFieldGuide(key);
    return [...group.fullMembers,...group.affiliates];
  };
  for(const [slug,split] of Object.entries(splitMemberships)){
    for(const {slug:key} of Object.values(split))
      assert.ok(roster(key).some(member=>member.href==="/schools/"+slug), key+" "+slug);
    assert.deepEqual(getSchoolConferences(directoryMemberships({SchoolSlug:slug},true)).map(c=>c.ConferenceName),[split.basketball.name]);
  }
  assert.equal(roster("mac").find(x=>x.href==="/schools/sacramento-state").kind,"football-only");
  for(const [key,slug] of [["mountain-west","utep"],["sun-belt","louisiana-tech"]]){
    assert.ok(roster(key).some(x=>x.href==="/schools/"+slug));
    assert.ok(!roster("cusa").some(x=>x.href==="/schools/"+slug));
  }
  for(const key of divisionIFieldGuideSlugs)
    for(const {href} of roster(key)) if(href.startsWith("/schools/")) assert.ok(schools.has(href.slice(9)),href);
});

test("basketball includes eligible expansion schools and San José State keeps its canonical URL",()=>{
  const wichita=expansion.find(s=>s.slug==="wichita-state");
  assert.ok(hasBasketballCoverage(wichita.slug));
  assert.equal(directoryMemberships(expansionDirectorySchool(wichita),true).conferences.ConferenceAbbreviation,"AAC");
  assert.match(read("app/schools/page.tsx"),/getExpansionSchools\(\)\s*\.filter\(\(school\) => !basketball \|\| hasBasketballCoverage\(school.slug\)/);
  assert.ok(schools.has("san-jose-state-"));
  assert.match(read("next.config.ts"),/source: "\/schools\/san-jose-state\/:path\*",\s*destination: "\/schools\/san-jose-state-\/:path\*"/);
});

test("basketball rivalry links offer the same teams a return path at every covered participant",()=>{
  const entries = value => Array.isArray(value) ? value : value ? [value] : [];
  for (const [school, value] of Object.entries(teamRivalries)) {
    for (const link of entries(value)) {
      const rivalry = allVerifiedRivalries.find(item => item.id === link.id);
      if (!rivalry) {
        // A dedicated rivalry route can own its own participant list.
        assert.ok(fs.existsSync(path.join(root, "app/rivalries", link.id, "page.tsx")), link.id);
        continue;
      }
      assert.ok(getFullRivalryArticle(link.id), `${school}: ${link.id} has no published story`);
      assert.ok(rivalry.schools.includes(school), `${school} is not a participant in ${link.id}`);
      for (const opponent of rivalry.schools.filter(hasBasketballCoverage)) {
        for (const team of link.teams) {
          assert.ok(entries(teamRivalries[opponent]).some(other =>
            other.id === link.id && other.teams.includes(team)
          ), `${opponent}: missing ${team} return link for ${link.id}`);
        }
      }
    }
  }
});
