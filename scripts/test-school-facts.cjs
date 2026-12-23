/* eslint-disable @typescript-eslint/no-require-imports */
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const ts=require("typescript");
const root=path.join(__dirname,"..");
function loadTs(file,requires={}) {
  const s=ts.transpileModule(fs.readFileSync(path.join(root,file),"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
  const m={exports:{}};
  new Function("require","module","exports",s)(name=>Object.hasOwn(requires,name)?requires[name]:require(name),m,m.exports);
  return m.exports;
}
const lib=loadTs("lib/schoolFacts/pilot.ts");
const geo=require("../lib/schoolFacts/stateOutlines.json");
const locations=require("../lib/schoolFacts/campusLocations.json");
const map=loadTs("lib/schoolFacts/stateMap.ts",{"./pilot":lib,"./stateOutlines.json":geo,"./campusLocations.json":locations});
const mottos=loadTs("lib/schoolFacts/mottos.ts",{"./pilot":lib});
const elevationData=require("../lib/schoolFacts/campusElevations.json");
const elevation=loadTs("lib/schoolFacts/elevation.ts",{"./campusLocations.json":locations,"./campusElevations.json":elevationData,"./pilot":lib});
const slugs=["arizona","brigham-young","delaware-state-university","kansas","ohio-state","south-carolina"];
test("verified shared facts exist only for reviewed schools and preserve sources",()=>{
  for(const slug of slugs){
    const f=lib.getVerifiedSchoolFacts(slug);
    assert.ok(f.enrollment.count>0 && /202[56]/.test(f.enrollment.period) && f.enrollment.scope);
    assert.ok(f.location.reference && f.location.elevationFeet>0);
    for(const item of [f.enrollment,f.motto,f.location,f.nicknameStory,f.mascot,f.conference]) assert.match(item.source.href,/^https:\/\//);
    assert.ok(lib.formatElevation(f.location).startsWith("≈"));
  }
  assert.equal(lib.getVerifiedSchoolFacts("not-reviewed"),undefined);
});
const contains=(ring,x,y)=>{
    let inside=false;
    for(let i=0,j=ring.length-1;i<ring.length;j=i++){
      const [xi,yi]=ring[i], [xj,yj]=ring[j];
      if((yi>y)!==(yj>y) && x<(xj-xi)*(y-yi)/(yj-yi)+xi)inside=!inside;
    }
    return inside;
  };
const insideState=(state,x,y)=>geo[state].reduce((n,r)=>n+Number(contains(r,x,y)),0)%2===1;
test("state outline and campus dot share coordinate projection",()=>{
  for(const slug of slugs){
    const f=lib.getVerifiedSchoolFacts(slug),m=map.stateMapFor(slug);
    assert.ok(insideState(f.location.state,f.location.longitude,f.location.latitude),slug);
    assert.ok(m.path.startsWith("M")&&m.path.includes("Z"));
    assert.ok(m.point[0]>=0&&m.point[0]<=120&&m.point[1]>=0&&m.point[1]<=108);
  }
  assert.equal(map.stateMapFor("not-reviewed"),null);
});

test("all 361 school locations produce visible state locator coordinates",()=>{
  assert.equal(Object.keys(locations).length,361);
  assert.equal(Object.keys(geo).length,51);
  for(const [slug,loc] of Object.entries(locations)){
    const m=map.stateMapFor(slug);
    assert.ok(m && m.path.startsWith("M") && m.state===loc.state,slug);
    assert.ok(m.point[0]>=0&&m.point[0]<=120&&m.point[1]>=0&&m.point[1]<=108,slug);
    assert.ok(insideState(loc.state,loc.longitude,loc.latitude),slug+" outside state geometry");
    assert.match(loc.unitId,/^\d{6}$/);
    assert.match(m.source,/^https:\/\//);
  }
});
test("profile motto glosses preserve original terms and handle reviewed corrections",()=>{
  assert.equal(mottos.getSchoolMotto("cal","Fiat Lux").translation,"English: Let there be light");
  assert.equal(mottos.getSchoolMotto("stanford","Die Luft der Freiheit weht").translation,"English: The wind of freedom blows");
  assert.equal(mottos.getSchoolMotto("ohio-state","Disciplina in Civitatem").translation,"Education for Citizenship");
  assert.equal(mottos.getSchoolMotto("oklahoma","Civitas sine Suffragio").text,"Civi et Reipublicae");
  assert.ok(mottos.getSchoolMotto("kansas","Videbo Progrediam").translation);
  assert.deepEqual(mottos.getSchoolMotto("unknown",null),{});
  assert.equal(mottos.getSchoolMotto("unknown","Learning").translation,undefined);
});

test("all campus elevations are source-backed, match locator coordinates, and preserve pilot facts",()=>{
  assert.equal(Object.keys(elevationData).length,356);
  for (const [slug,loc] of Object.entries(locations)) {
    const e=elevation.getCampusElevation(slug);
    assert.ok(e && Number.isFinite(e.elevationFeet) && e.reference,slug);
    if (slugs.includes(slug)) {
      assert.deepEqual(e,lib.getVerifiedSchoolFacts(slug).location);
    } else {
      assert.equal(elevationData[slug].latitude,loc.latitude);
      assert.equal(elevationData[slug].longitude,loc.longitude);
      assert.equal(e.elevationFeet,(Math.round(elevationData[slug].meters/.3048/10)*10 || 0));
      assert.match(e.source.href,/^https:\/\/www.usgs.gov/);
    }
  }
  assert.equal(elevation.getCampusElevation("not-a-school"),undefined);
});

test("Arizona shares verified enrollment, seal motto and campus elevation",()=>{
  const f=lib.getVerifiedSchoolFacts("arizona");
  assert.equal(f.enrollment.count,67714);
  assert.match(f.enrollment.scope,/Global Campus/);
  assert.equal(mottos.getSchoolMotto("arizona","Bear Down").text,"Sursum");
  assert.equal(mottos.getSchoolMotto("arizona","Bear Down").translation,"Upwards");
  assert.equal(elevation.getCampusElevation("arizona").elevationFeet,2440);
  assert.equal(f.location.latitude,locations.arizona.latitude);
  assert.equal(f.location.longitude,locations.arizona.longitude);
});
