/* eslint-disable @typescript-eslint/no-require-imports -- Node-only security guard tests. */
"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const { assertContributorBackendTarget, DEVELOPMENT_REF, PRODUCTION_REF }=require("../lib/contributions/targetGuard.cjs");
const dev={
  CTG_CONTRIBUTOR_WRITES_ENABLED:"1",
  CTG_CONTRIBUTOR_TARGET:"development",
  CTG_CONTRIBUTOR_PROJECT_REF:DEVELOPMENT_REF,
  CTG_CONTRIBUTOR_SUPABASE_URL:`https://${DEVELOPMENT_REF}.supabase.co`,
  VERCEL_ENV:"development",
};
test("only explicit approved development destination may enable contributor writes",()=>{
  const result=assertContributorBackendTarget(dev);
  assert.deepEqual(result,{target:"development",projectRef:DEVELOPMENT_REF});
  assert.throws(()=>assertContributorBackendTarget({...dev,CTG_CONTRIBUTOR_WRITES_ENABLED:"0"}),/disabled/);
  assert.throws(()=>assertContributorBackendTarget({...dev,CTG_CONTRIBUTOR_PROJECT_REF:PRODUCTION_REF,CTG_CONTRIBUTOR_SUPABASE_URL:`https://${PRODUCTION_REF}.supabase.co`}),/isolated CTG development/);
  assert.throws(()=>assertContributorBackendTarget({...dev,VERCEL_ENV:"production"}),/isolated CTG development/);
});
test("fixtures and unapproved previews cannot write",()=>{
  assert.throws(()=>assertContributorBackendTarget({...dev,NEXT_PUBLIC_CTG_FIXTURE_MODE:"1"}),/blocked/);
  assert.throws(()=>assertContributorBackendTarget({...dev,CTG_PREVIEW_FIXTURES:"1"}),/blocked/);
  assert.throws(()=>assertContributorBackendTarget({...dev,VERCEL_ENV:"preview"}),/blocked/);
  const isolatedPreview={...dev,VERCEL_ENV:"preview",CTG_CONTRIBUTOR_ALLOW_ISOLATED_PREVIEW:"1"};
  assert.equal(assertContributorBackendTarget(isolatedPreview).target,"development");
});
test("URL must match exact project: no redirects, query, user info, HTTP or alternate domains",()=>{
  for(const url of [
    "http://"+DEVELOPMENT_REF+".supabase.co",
    "https://"+DEVELOPMENT_REF+".supabase.co.evil.test",
    "https://"+DEVELOPMENT_REF+".supabase.co/extra",
    "https://"+DEVELOPMENT_REF+".supabase.co/?key=abc",
    "https://user@"+DEVELOPMENT_REF+".supabase.co",
  ]) assert.throws(()=>assertContributorBackendTarget({...dev,CTG_CONTRIBUTOR_SUPABASE_URL:url}),/URL/);
});
test("production target requires independently authorized production release",()=>{
  const prod={
    ...dev,
    CTG_CONTRIBUTOR_TARGET:"production",
    CTG_CONTRIBUTOR_PROJECT_REF:PRODUCTION_REF,
    CTG_CONTRIBUTOR_SUPABASE_URL:`https://${PRODUCTION_REF}.supabase.co`,
    VERCEL_ENV:"production",
  };
  assert.throws(()=>assertContributorBackendTarget(prod),/separately approved/);
  assert.throws(()=>assertContributorBackendTarget({...prod,CTG_CONTRIBUTOR_PRODUCTION_APPROVED:"0"}),/separately approved/);
  assert.equal(assertContributorBackendTarget({...prod,CTG_CONTRIBUTOR_PRODUCTION_APPROVED:"1"}).target,"production");
});
