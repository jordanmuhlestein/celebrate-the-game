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
const map=loadTs("lib/schoolFacts/stateMap.ts",{"./pilot":lib,"./stateOutlines.json":geo});
const slugs=["brigham-young","delaware-state-university","kansas","ohio-state","south-carolina"];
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
test("state outline and campus dot share coordinate projection",()=>{
  const contains=(ring,x,y)=>{
    let inside=false;
    for(let i=0,j=ring.length-1;i<ring.length;j=i++){
      const [xi,yi]=ring[i], [xj,yj]=ring[j];
      if((yi>y)!==(yj>y) && x<(xj-xi)*(y-yi)/(yj-yi)+xi)inside=!inside;
    }
    return inside;
  };
  for(const slug of slugs){
    const f=lib.getVerifiedSchoolFacts(slug),m=map.stateMapFor(slug);
    assert.ok(contains(geo[f.location.state][0],f.location.longitude,f.location.latitude),slug);
    assert.ok(m.path.startsWith("M")&&m.path.includes("Z"));
    assert.ok(m.point[0]>=0&&m.point[0]<=120&&m.point[1]>=0&&m.point[1]<=108);
  }
  assert.equal(map.stateMapFor("not-reviewed"),null);
});
