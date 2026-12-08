/* eslint-disable @typescript-eslint/no-require-imports */
const test=require("node:test");
const assert=require("node:assert/strict");
const path=require("node:path");
const fs=require("node:fs");
const { pathToFileURL }=require("node:url");
const filename=name=>path.resolve(__dirname,"..",name);
const read=name=>fs.readFileSync(filename(name),"utf8");
const projection=import(pathToFileURL(filename("lib/pledge-insights.mjs")).href);
const fixture=import(pathToFileURL(filename("lib/pledge-insights-fixture.mjs")).href);
const h=n=>n.toString(16).padStart(64,"0");

test("empty aggregate report is truthful and timezone-explicit", async()=>{
  const {buildPledgeInsights}=await projection;
  const r=buildPledgeInsights({asOf:"2026-12-07T15:00:00Z"});
  assert.equal(r.total,0);
  assert.equal(r.representedSchools,0);
  assert.equal(r.daily.length,30);
  assert.ok(r.daily.every(x=>x.count===0));
  assert.equal(r.timezone,"UTC");
  assert.ok(!Object.hasOwn(r,"namedParticipants"));
  assert.ok(!Object.hasOwn(r,"privateNamesCount"));
});

test("aggregates single-count pledge receipts, UTC days and voluntary favorites",async()=>{
  const {buildPledgeInsights}=await projection;
  const data={
    asOf:"2026-12-07T09:00:00.000Z",
    pledges:[
      {receipt_hash:h(1),created_at:"2026-12-07T08:00:00Z"},
      {receipt_hash:h(1),created_at:"2026-12-07T08:00:00Z"},
      {receipt_hash:h(2),created_at:"2026-12-01T23:59:59Z"},
      {receipt_hash:h(3),created_at:"2026-11-30T23:59:59Z"},
      {receipt_hash:h(4),created_at:"2026-11-08T15:00:00Z"},
      {receipt_hash:"invalid",created_at:"2026-12-07T08:00:00Z"},
      {receipt_hash:h(5),created_at:"2099-12-07T08:00:00Z"},
    ],
    favoriteSchools:[
      {receipt_hash:h(1),school_slug:"duke"},
      {receipt_hash:h(1),school_slug:"duke"},
      {receipt_hash:h(1),school_slug:"miami-(ohio)"},
      {receipt_hash:h(2),school_slug:"duke"},
      {receipt_hash:"fake",school_slug:"utah"},
    ],
    // Older callers may still pass a names property; the projection ignores it.
    names:[{receipt_hash:h(1),display_name:"Must Not Be Used"}],
  };
  const r=buildPledgeInsights(data);
  assert.equal(r.total,4);
  assert.equal(r.last7Days,2);
  assert.equal(r.last30Days,4);
  assert.equal(r.representedSchools,2);
  assert.equal(r.pledgesWithFavoriteSchools,2);
  assert.deepEqual(r.topSchools,[{slug:"duke",count:2},{slug:"miami-(ohio)",count:1}]);
  assert.equal(r.daily.filter(x=>x.count===1).length,4);
  const serialized=JSON.stringify(r);
  assert.ok(!serialized.includes(h(1))&&!serialized.includes(h(2)));
  assert.doesNotMatch(serialized,/Must Not Be Used|display_name|namedParticipants|privateNamesCount/);
});

test("aggregate CSV does not export any per-person identifiers",async()=>{
  const {buildPledgeInsights,exportPledgeInsightsCsv}=await projection;
  const r=buildPledgeInsights({
    asOf:"2026-12-07T16:00:00Z",
    pledges:[{receipt_hash:h(7),created_at:"2026-12-07T10:00:00Z"}],
    favoriteSchools:[{receipt_hash:h(7),school_slug:"ohio-state"}],
  });
  const csv=exportPledgeInsightsCsv(r);
  assert.match(csv,/"school","ohio-state","1"/);
  assert.doesNotMatch(csv,new RegExp(h(7)));
  assert.doesNotMatch(csv,/receipt_hash|display_name|namedParticipants|email/);
});

test("fictional sample contains only aggregate counts and schools",async()=>{
  const {samplePledgeInsights}=await fixture;
  const r=samplePledgeInsights(new Date("2026-12-07T12:00:00Z"));
  assert.equal(r.source,"fictional-preview");
  assert.match(r.notice,/fictional/);
  assert.equal(r.total,8);
  assert.ok(!Object.hasOwn(r,"namedParticipants"));
  assert.doesNotMatch(JSON.stringify(r),/Alex Example|Taylor Example|Morgan Example/);
  assert.doesNotMatch(read("lib/pledge-insights-fixture.mjs"),/display_name|const names/);
});

test("editor endpoint requires founder auth before returning anything",()=>{
  const api=read("app/api/editor/pledge-insights/route.ts");
  assert.match(api,/await requireFounder\(request\)/);
  assert.ok(api.indexOf("await requireFounder(request)")<api.indexOf("samplePledgeInsights()"));
  assert.match(api,/process\.env\.VERCEL_ENV !== "preview"/);
  assert.match(api,/CTG_PLEDGE_INSIGHTS_PREVIEW_FIXTURE !== "1"/);
  assert.match(api,/responseError\(error\)/);
  assert.match(api,/noStore/);
  assert.doesNotMatch(api,/serviceClient|CTG_PLEDGE_PROD_SERVICE_ROLE_KEY/);
});

test("founder dashboard does not have signer names or a public directory",()=>{
  const ui=read("app/admin/pledge-insights/PledgeInsightsClient.tsx");
  assert.match(ui,/Continue with Google/);
  assert.match(ui,/\/api\/editor\/pledge-insights/);
  assert.match(ui,/Authorization:/);
  assert.match(ui,/fictional-preview/);
  assert.match(ui,/Anonymous participation overview/);
  assert.match(ui,/aggregatedCsv/);
  assert.doesNotMatch(ui,/namedParticipants|privateNamesCount|setView|Private names|display_name/);
  assert.match(read("app/admin/pledge-insights/page.tsx"),/index: false/);
});
