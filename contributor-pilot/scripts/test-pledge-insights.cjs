/* eslint-disable @typescript-eslint/no-require-imports */
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const { pathToFileURL } = require("node:url");

const filename = name => path.resolve(__dirname, "..", name);
const read = name => fs.readFileSync(filename(name),"utf8");
const projection = import(pathToFileURL(filename("lib/pledge-insights.mjs")).href);
const fixture = import(pathToFileURL(filename("lib/pledge-insights-fixture.mjs")).href);
const h = n => n.toString(16).padStart(64,"0");

test("empty founder report is truthful and timezone-explicit", async () => {
  const { buildPledgeInsights } = await projection;
  const r = buildPledgeInsights({ asOf:"2026-12-07T15:00:00Z" });
  assert.equal(r.total,0);
  assert.equal(r.privateNamesCount,0);
  assert.equal(r.representedSchools,0);
  assert.deepEqual(r.namedParticipants,[]);
  assert.equal(r.daily.length,30);
  assert.ok(r.daily.every(x => x.count===0));
  assert.equal(r.timezone,"UTC");
});

test("single-count receipts, rolling UTC day totals and voluntary favorites", async () => {
  const { buildPledgeInsights } = await projection;
  const data = {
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
    names:[
      {receipt_hash:h(1),display_name:"First Example"},
      {receipt_hash:h(2),display_name:"Second Example"},
      {receipt_hash:"fake",display_name:"Should Never Appear"},
    ],
  };
  const r = buildPledgeInsights(data);
  assert.equal(r.total,4);
  assert.equal(r.last7Days,2);
  assert.equal(r.last30Days,4);
  assert.equal(r.representedSchools,2);
  assert.equal(r.pledgesWithFavoriteSchools,2);
  assert.deepEqual(r.topSchools,[{slug:"duke",count:2},{slug:"miami-(ohio)",count:1}]);
  assert.equal(r.privateNamesCount,2);
  assert.equal(r.namedParticipants.length,2);
  const serialized = JSON.stringify(r);
  assert.ok(!serialized.includes(h(1)) && !serialized.includes(h(2)),"Receipt hashes leaked");
  assert.ok(!serialized.includes("Should Never Appear"),"Unknown receipt name leaked");
  assert.equal(r.daily.filter(x => x.count===1).length,4);
});

test("names remain separate from school choices and aggregate CSV excludes identities", async () => {
  const { buildPledgeInsights,exportPledgeInsightsCsv } = await projection;
  const r=buildPledgeInsights({
    asOf:"2026-12-07T16:00:00Z",
    pledges:[{receipt_hash:h(7),created_at:"2026-12-07T10:00:00Z"}],
    favoriteSchools:[{receipt_hash:h(7),school_slug:"ohio-state"}],
    names:[{receipt_hash:h(7),display_name:"Private Example"}],
  });
  assert.equal(r.namedParticipants[0].name,"Private Example");
  assert.ok(!Object.hasOwn(r.namedParticipants[0],"school_slug"));
  assert.ok(!Object.hasOwn(r.namedParticipants[0],"receipt_hash"));
  const csv=exportPledgeInsightsCsv(r);
  assert.match(csv,/"school","ohio-state","1"/);
  assert.doesNotMatch(csv,/Private Example/);
  assert.doesNotMatch(csv,new RegExp(h(7)));
  assert.doesNotMatch(csv,/receipt_hash/);
});

test("fixture uses explicit fictional labels and no real user records", async () => {
  const { samplePledgeInsights }=await fixture;
  const x=samplePledgeInsights(new Date("2026-12-07T12:00:00Z"));
  assert.equal(x.source,"fictional-preview");
  assert.match(x.notice,/fictional/i);
  assert.equal(x.total,8);
  assert.equal(x.privateNamesCount,3);
  assert.deepEqual(x.namedParticipants.map(v=>v.name).sort(),
    ["Alex Example","Morgan Example","Taylor Example"]);
});

test("editor endpoint requires founder authentication BEFORE any sample data", () => {
  const api=read("app/api/editor/pledge-insights/route.ts");
  assert.match(api,/await requireFounder\(request\)/);
  assert.ok(api.indexOf("await requireFounder(request)") < api.indexOf("samplePledgeInsights()"));
  assert.match(api,/process\.env\.VERCEL_ENV !== "preview"/);
  assert.match(api,/CTG_PLEDGE_INSIGHTS_PREVIEW_FIXTURE !== "1"/);
  assert.match(api,/responseError\(error\)/);
  assert.match(api,/noStore/);
  assert.doesNotMatch(api,/serviceClient|NEXT_PUBLIC_CTG_PLEDGE|ctg_pledge\.signer_names|CTG_PLEDGE_PROD_SERVICE_ROLE_KEY/);
});

test("private names are never published or exported by dashboard", () => {
  const ui=read("app/admin/pledge-insights/PledgeInsightsClient.tsx");
  assert.match(ui,/Continue with Google/);
  assert.match(ui,/\/api\/editor\/pledge-insights/);
  assert.match(ui,/Authorization:/);
  assert.match(ui,/fictional-preview/);
  assert.match(ui,/Private founder view|private founder view/);
  assert.match(ui,/namedParticipants/);
  assert.match(ui,/aggregatedCsv/);
  assert.match(ui,/Individual names and receipts are never exported/);
  assert.doesNotMatch(ui,/CTG_PLEDGE_PROD_SERVICE_ROLE_KEY/);
  assert.match(read("app/admin/pledge-insights/page.tsx"),/index: false/);
});
