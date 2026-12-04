/* eslint-disable @typescript-eslint/no-require-imports -- Node's built-in test runner and server-only CommonJS policy module. */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {
  validateSubmission, validateImageMetadata, validatePhotoPermission,
  createPrivateStatusToken, verifyPrivateStatusToken, assertTransition,
} = require("../lib/contributions/serverPolicy.cjs");
const root = path.resolve(__dirname, "..");
const schema = fs.readFileSync(path.join(root, "docs/implementation/contributor-phase1-private-schema.sql"), "utf8");
const sample = { kind: "story", school_name: "BYU", description: "A firsthand campus tradition.", email_updates_opt_in: false };

test("valid story is normalized without untrusted status/approval fields", () => {
  const got = validateSubmission({...sample, status: "published", verified: true, title: "  Cougar Walk  "});
  assert.equal(got.title, "Cougar Walk");
  assert.equal(got.status, undefined);
  assert.equal(got.verified, undefined);
  assert.equal(got.email_updates_opt_in, false);
});
test("requires actual evidence content", () => {
  assert.throws(() => validateSubmission({...sample, description:"   "}), /invalid length/);
  assert.throws(() => validateSubmission({...sample, school_name:"A"}), /short/);
  assert.throws(() => validateSubmission({...sample, description:"x".repeat(6001)}), /length/);
});
test("correction must reference a real CTG https address", () => {
  const base = {...sample,kind:"correction",proposed_correction_url:"https://celebratethegame.org/schools/byu"};
  assert.match(validateSubmission(base).proposed_correction_url,/celebratethegame.org/);
  for (const value of [
    "https://celebratethegame.org.evil.example/", "http://celebratethegame.org/",
    "https://bad.example/", "https://foo@celebratethegame.org/",
    "javascript:alert(1)",
  ]) assert.throws(() => validateSubmission({...base,proposed_correction_url:value}), /Correction/);
});
test("unverified affiliations never become trusted administrator roles", () => {
  assert.throws(()=>validateSubmission({...sample,contributor_role:"admin"}), /affiliation/);
  assert.equal(validateSubmission({...sample,contributor_role:"university_representative"}).contributor_role, "university_representative");
});
test("email opt-in needs an actual address", () => {
  assert.throws(() => validateSubmission({...sample,email_updates_opt_in:true}), /email/i);
  assert.throws(() => validateSubmission({...sample,contributor_email:"not-an-email"}), /email/i);
  assert.equal(validateSubmission({...sample,email_updates_opt_in:true,contributor_email:"fan@example.com"}).email_updates_opt_in,true);
});
test("photo metadata is bounded and excludes executable files", () => {
  assert.deepEqual(validateImageMetadata({contentType:"image/jpeg",byteSize:1024,filename:"gameday.jpg"}),{contentType:"image/jpeg",byteSize:1024,filename:"gameday.jpg"});
  assert.throws(()=>validateImageMetadata({contentType:"application/javascript",byteSize:50,filename:"x.js"}),/type/);
  assert.throws(()=>validateImageMetadata({contentType:"image/png",byteSize:12582913,filename:"x.png"}),/size/);
  assert.throws(()=>validateImageMetadata({contentType:"image/png",byteSize:10,filename:"../x.png"}),/filename/);
});
test("photo permission requires explicit affirmative consent", () => {
  const rights = {rights_holder:"Photographer",agreement_version:"DRAFT-1", public_credit_preference:"none",affirms_legal_age_and_authority:true,website_license_granted:true};
  assert.equal(validatePhotoPermission(rights).promotional_license_granted,false);
  assert.equal(validatePhotoPermission({...rights,promotional_license_granted:true}).promotional_license_granted,true);
  assert.throws(()=>validatePhotoPermission({...rights,website_license_granted:false}),/confirmations/);
  assert.throws(()=>validatePhotoPermission({...rights,affirms_legal_age_and_authority:false}),/confirmations/);
});
test("anonymous contributor tokens are unguessable and hashes can be compared", () => {
  const one=createPrivateStatusToken(),two=createPrivateStatusToken();
  assert.equal(one.sha256.length,64);
  assert.notEqual(one.token,two.token);
  assert.equal(verifyPrivateStatusToken(one.token,one.sha256),true);
  assert.equal(verifyPrivateStatusToken(two.token,one.sha256),false);
  assert.equal(verifyPrivateStatusToken("",one.sha256),false);
});
test("publication cannot bypass approvals or rights checks", () => {
  assert.throws(()=>assertTransition("received","published",{humanApproved:true}),/transition/);
  assert.throws(()=>assertTransition("approved_for_draft","published"),/Human/);
  assert.throws(()=>assertTransition("approved_for_draft","published",{humanApproved:true,licenseRevoked:true}),/Withdrawn/);
  assert.throws(()=>assertTransition("approved_for_draft","published",{humanApproved:true,photoAssets:[{scan_status:"quarantined",rights_review:"approved",has_web_license:true}]}),/image/i);
  assert.equal(assertTransition("approved_for_draft","published",{humanApproved:true,photoAssets:[{scan_status:"clean",rights_review:"approved",has_web_license:true}]}),true);
});
test("private SQL schema is strictly outside exposed public schema", () => {
  for (const table of ["contributor_submissions","submission_assets","photo_permissions","editorial_reviews","submission_events"]) {
    assert.match(schema,new RegExp("create table if not exists ctg_contributions\\."+table));
    assert.match(schema,new RegExp("alter table ctg_contributions\\."+table+" enable row level security"));
  }
  assert.match(schema,/revoke all on all tables in schema ctg_contributions from public, anon, authenticated/i);
  assert.match(schema,/revoke all on schema ctg_contributions from public, anon, authenticated/i);
  assert.doesNotMatch(schema,/grant (?:select|insert|update|delete|all) on all tables in schema ctg_contributions to (?:anon|authenticated)/i);
});
test("photo quarantine is private and requires license and human review", () => {
  assert.match(schema,/ctg-contributions-quarantine', false, 12582912/);
  assert.match(schema,/a\.scan_status <> 'clean'/);
  assert.match(schema,/photo_license_revoked/);
  assert.match(schema,/rights_approved/);
  assert.match(schema,/Human editorial approval is required/);
  assert.match(schema,/New submissions must enter the unverified received queue/);
  assert.match(schema,/ctg_review_asset_integrity/);
  assert.match(schema,/append-only/);
});
test("no live intake route or public uploads are introduced by this phase", () => {
  const fixtureRoute=fs.readFileSync(path.join(root,"app/contribute/page.tsx"),"utf8");
  assert.match(fixtureRoute,/NEXT_PUBLIC_CTG_FIXTURE_MODE !== "1"/);
  assert.doesNotMatch(fixtureRoute,/createClient|supabase.*insert|service_role/);
});
