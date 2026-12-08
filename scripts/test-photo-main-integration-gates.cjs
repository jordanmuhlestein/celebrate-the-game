/* eslint-disable @typescript-eslint/no-require-imports -- source safety boundary regression */
"use strict";

const {test}=require("node:test");
const assert=require("node:assert/strict");
const {readFileSync}=require("node:fs");
const {resolve}=require("node:path");
const source=(name)=>readFileSync(resolve(__dirname,"..",name),"utf8");

test("merged photo draft retains currently published contribution availability",()=>{
  const form=source("app/contribute/ContributionPreviewForm.tsx");
  const page=source("app/contribute/page.tsx");
  assert.match(page,/Stories and corrections are open/);
  assert.match(page,/Photograph uploads are not open yet/);
  assert.match(form,/Photograph submissions are not open yet/);
  assert.match(form,/Stories and corrections are open now/);
  assert.match(form,/setKind\("story"\)/);
  assert.match(form,/setKind\("correction"\)/);
  assert.match(form,/if \(!intakeEnabled \|\| kind === "photo" \|\| busy\) return;/);
  assert.match(form,/fetch\("\/api\/contribute"/);
});

test("photo draft UI needs two explicit opt-ins and does not unlock server upload",()=>{
  const form=source("app/contribute/ContributionPreviewForm.tsx");
  const draft=source("app/contribute/PhotoContributionDraft.tsx");
  const gate=source("lib/contributions/photo-direct-upload.ts");
  const policy=source("lib/contributions/photo-launch-policy.ts");
  assert.match(form,/NEXT_PUBLIC_CTG_PHOTO_UPLOAD_UI_ENABLED === "1"/);
  assert.match(form,/NEXT_PUBLIC_CTG_PHOTO_EMAIL_UI_ENABLED === "1"/);
  assert.match(form,/<PhotoContributionDraft \/>/);
  assert.match(draft,/NEXT_PUBLIC_CTG_PHOTO_UPLOAD_UI_ENABLED === "1" &&/);
  for(const name of [
    "CTG_PHOTO_UPLOADS_ENABLED",
    "CTG_PHOTO_LAUNCH_READY",
    "CTG_PHOTO_PRIVATE_WORKER_VERIFIED",
    "CTG_PHOTO_MALWARE_WORKER_VERIFIED",
    "CTG_PHOTO_MANUAL_SAFETY_PROTOCOL_APPROVED",
    "CTG_PHOTO_REPORTING_PROCEDURE_APPROVED",
    "CTG_PHOTO_ABUSE_CONTROLS_VERIFIED",
    "CTG_PHOTO_QUARANTINE_RETENTION_VERIFIED",
  ])assert.ok(gate.includes('"' + name + '"'),name+" was not checked server-side");
  assert.match(policy,/paused: true/);
  assert.match(gate,/requirements\.some\(name=>env\[name\]!=="1"\)/);
});

test("reconciled dependencies keep both site analytics and private photo sanitization",()=>{
  const pkg=JSON.parse(source("package.json"));
  const lock=JSON.parse(source("package-lock.json"));
  assert.equal(pkg.dependencies["@vercel/analytics"],"2.0.1");
  assert.equal(pkg.dependencies.sharp,"0.35.5");
  assert.equal(lock.packages[""].dependencies["@vercel/analytics"],pkg.dependencies["@vercel/analytics"]);
  assert.equal(lock.packages[""].dependencies.sharp,pkg.dependencies.sharp);
  assert.equal(lock.packages["node_modules/sharp"].version,"0.35.5");
  assert.equal(lock.packages["node_modules/@vercel/analytics"].version,"2.0.1");
});

test("photo production authorization does not accidentally expose uploads as public GET",()=>{
  const p=source("app/api/contribute/photo/upload-intent/route.ts");
  const f=source("app/api/contribute/photo/finalize/route.ts");
  assert.match(p,/prepareSignedPhotoUpload/);
  assert.match(f,/finalizePrivatePhotoUpload/);
  assert.match(f,/publication:false/);
  assert.match(p,/export async function GET\(\)/);
  assert.match(f,/export async function GET\(\)/);
  assert.doesNotMatch(p,/service_role|sb_secret_|getPublicUrl/);
  assert.doesNotMatch(f,/service_role|sb_secret_|getPublicUrl/);
});
