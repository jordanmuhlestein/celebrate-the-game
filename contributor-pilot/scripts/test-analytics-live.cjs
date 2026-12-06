/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS test harness. */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const root = path.resolve(__dirname, "..");
const apiFile = path.join(root, "app/api/editor/analytics-live/route.ts");
const original = fs.readFileSync(apiFile, "utf8");

function importRoute(overrides) {
  const { outputText } = ts.transpileModule(original, {compilerOptions:{
    module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2022
  },fileName:apiFile});
  const m = new Module(apiFile, module);
  m.filename=apiFile;
  m.paths=Module._nodeModulePaths(path.dirname(apiFile));
  const realRequire=m.require.bind(m);
  m.require=(name)=> name in overrides ? overrides[name] : realRequire(name);
  m._compile(outputText, apiFile);
  return m.exports;
}
class PublicError extends Error {
  constructor(statusCode,message){super(message);this.statusCode=statusCode;}
}
const noStore={"Cache-Control":"private, no-store"};
let approved=true;
let providerCalls=[];
const route=importRoute({"../../../../lib/server":{
  PublicError, noStore,
  requireFounder:async()=>{
    if(!approved)throw new PublicError(403,"Unauthorized founder");
  },
  responseError:(err)=>Response.json({error:err.message},{status:err.statusCode||500,headers:noStore})
}});
function mockRequest(days="30"){
  return {url:"https://example.invalid/api/editor/analytics-live?days="+days};
}
function provider(url,options) {
  const u=new URL(url);
  assert.equal(u.hostname,"api.vercel.com");
  assert.equal(u.searchParams.get("projectId"),"prj_6U5iRD68HcGryspko4wRPi7xMSJI");
  assert.equal(u.searchParams.get("teamId"),"team_ms56ZSR9UUfOlgl5ckG1dTP2");
  assert.equal(options.headers.Authorization,"Bearer example-test-token");
  assert.equal(options.cache,"no-store");
  providerCalls.push(u);
  const by=u.searchParams.get("by");
  const filter=u.searchParams.get("filter");
  const count=u.pathname.endsWith("/count");
  let data;
  if(count){
    // Match Vercel's observed behavior: count truncates "until" to UTC midnight.
    // The current day must be requested using the following UTC midnight.
    const now = new Date();
    const todayStartUTC = Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate());
    const includesToday = Date.parse(u.searchParams.get("until")) >= todayStartUTC + 86400000;
    data=includesToday
      ? {visitors:1,pageviews:filter?.includes("/schools/")?1:filter?.includes("/experiences/")?2:7}
      : {visitors:0,pageviews:0};
  }else if(by==="day"){
    const now=new Date();
    const utcStart=Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate());
    data=[
      {timestamp:new Date(utcStart).toISOString(),visitors:1,pageviews:7},
      {timestamp:new Date(utcStart+86400000).toISOString(),visitors:0,pageviews:0}
    ];
  }else if(by==="requestPath"){
    data=[
      {requestPath:"/schools/ohio-state",pageviews:1,visitors:1},
      {requestPath:"/experiences/script-ohio",pageviews:2,visitors:1},
      {requestPath:"/rivalries/holy-war",pageviews:1,visitors:1}
    ];
  }else if(by==="referrerHostname"){
    data=[{referrerHostname:"",pageviews:7,visitors:1}];
  }else if(by==="deviceType"){
    data=[{deviceType:"desktop",pageviews:7,visitors:1}];
  }else if(by==="country"){
    data=[{country:"US",pageviews:7,visitors:1}];
  }else throw Error("Unexpected grouping "+by);
  return Promise.resolve(new Response(JSON.stringify({version:1,data}),{status:200,headers:{"content-type":"application/json"}}));
}
test("live analytics respects founder auth, server-only token, actual provider schema and privacy",async(t)=>{
  const oldToken=process.env.CTG_VERCEL_WEB_ANALYTICS_TOKEN;
  const oldFetch=global.fetch;
  try{
    global.fetch=provider;
    process.env.CTG_VERCEL_WEB_ANALYTICS_TOKEN="example-test-token";
    await t.test("non-founder has no access and performs no provider call",async()=>{
      providerCalls=[];approved=false;
      const res=await route.GET(mockRequest());
      assert.equal(res.status,403);assert.equal(providerCalls.length,0);
      approved=true;
    });
    await t.test("no private server token fails closed",async()=>{
      providerCalls=[];delete process.env.CTG_VERCEL_WEB_ANALYTICS_TOKEN;
      const res=await route.GET(mockRequest());assert.equal(res.status,503);
      assert.equal(providerCalls.length,0);assert.equal(res.headers.get("cache-control"),"private, no-store");
      process.env.CTG_VERCEL_WEB_ANALYTICS_TOKEN="example-test-token";
    });
    await t.test("live 7-day window returns real-schema metrics, never samples",async()=>{
      providerCalls=[];
      const res=await route.GET(mockRequest("7"));const j=await res.json();
      assert.equal(res.status,200);assert.equal(res.headers.get("cache-control"),"private, no-store");
      assert.equal(j.source,"vercel");assert.equal(j.days,7);
      assert.equal(j.summary[0].value,1);assert.equal(j.summary[1].value,7);
      assert.equal(j.summary[2].value,1);assert.equal(j.summary[3].value,2);
      assert.equal(j.schools[0].name,"Ohio State");assert.equal(j.experiences[0].name,"Script Ohio");
      assert.equal(j.channels[0].name,"No referrer provided");assert.equal(j.devices[0].share,100);
      assert.deepEqual(j.traffic,[7]);
      assert.equal(providerCalls.length,8);
      const since=Date.parse(providerCalls[0].searchParams.get("since"));
      const until=Date.parse(providerCalls[0].searchParams.get("until"));
      assert.equal(until-since,7*86400000);
      const now = new Date();
      const todayStartUTC = Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate());
      assert.equal(until,todayStartUTC+86400000,"until must include the current UTC day");
      assert.equal(since,todayStartUTC-6*86400000,"since must include exactly seven UTC calendar days");
      assert.ok(providerCalls.every(call=>Date.parse(call.searchParams.get("until"))===until));
      assert.equal(JSON.stringify(j).includes("example-test-token"),false);
    });
    await t.test("30-day window uses inclusive current UTC day and reconciles page rankings",async()=>{
      providerCalls=[];
      const res=await route.GET(mockRequest("30"));const j=await res.json();
      assert.equal(res.status,200);
      assert.equal(j.summary[0].value,1);assert.equal(j.summary[1].value,7);
      assert.equal(j.summary[2].value,1);assert.equal(j.summary[3].value,2);
      assert.ok(j.schools[0].views<=j.summary[1].value);
      const since=Date.parse(providerCalls[0].searchParams.get("since"));
      const until=Date.parse(providerCalls[0].searchParams.get("until"));
      const now=new Date();
      const todayStartUTC=Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate());
      assert.equal(since,todayStartUTC-29*86400000);
      assert.equal(until,todayStartUTC+86400000);
      assert.equal(until-since,30*86400000);
    });
    await t.test("rejects unretained 90 days without calling provider",async()=>{
      providerCalls=[];
      const res=await route.GET(mockRequest("90"));
      assert.equal(res.status,400);assert.equal(providerCalls.length,0);
    });
    await t.test("upstream 403 does not reveal internal provider body",async()=>{
      global.fetch=async()=>new Response("private upstream details",{status:403});
      const res=await route.GET(mockRequest());
      assert.equal(res.status,502);assert.doesNotMatch(JSON.stringify(await res.json()),/private upstream details/);
    });
  }finally{
    approved=true;
    if(oldToken===undefined)delete process.env.CTG_VERCEL_WEB_ANALYTICS_TOKEN;
    else process.env.CTG_VERCEL_WEB_ANALYTICS_TOKEN=oldToken;
    global.fetch=oldFetch;
  }
});
