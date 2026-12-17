/* eslint-disable @typescript-eslint/no-require-imports -- static Node checks are intentionally CommonJS. */
"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const root=path.resolve(__dirname,"..");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");

test("main CTG fixture safety configuration remains untouched",()=>{
 const next=read("next.config.ts");
 assert.match(next,/Fixture mode requires a build environment without database credentials/);
 assert.match(next,/NEXT_PUBLIC_CTG_FIXTURE_MODE/);
 const config=JSON.parse(read("vercel.json"));
 assert.equal(config.git.deploymentEnabled["feature/ctg-contributor-portal-phase2-2026-12-03"],false);
});
test("pilot may target only CTG development database",()=>{
 const cfg=read("contributor-pilot/next.config.ts");
 const server=read("contributor-pilot/lib/server.ts");
 assert.match(server,/wkgyajmdxygnbfwxdgrz/);
 assert.match(cfg,/wkgyajmdxygnbfwxdgrz/);
 assert.match(server,/VERCEL_ENV === "production"/);
 assert.match(server,/CTG_CONTRIBUTOR_PILOT_ENABLED !== "1"/);
 assert.match(server,/CTG_CONTRIBUTOR_DEV_SERVICE_ROLE_KEY/);
 assert.doesNotMatch(server,/uvyojkqnuaxxellhomsp/);
});
test("editorial review API verifies a Google identity and private allowlist",()=>{
 const source=read("contributor-pilot/lib/server.ts");
 assert.match(source,/auth\.getUser\(token\)/);
 assert.match(source,/user\.identities\?\.some\(i=>i\.provider==="google"\)/);
 assert.match(source,/CTG_CONTRIBUTOR_EDITOR_IDS/);
 const route=read("contributor-pilot/app/api/editor/route.ts");
 assert.match(route,/await requireFounder\(req\)/);
 // Recording an existing story URL is allowed. Publishing content directly is not.
 assert.match(route,/assertSameOrigin\(req\);[\s\S]*await requireFounder\(req\);[\s\S]*if\(body\.action==="mark_published"\)/);
 assert.match(route,/url\.origin!=="https:\/\/celebratethegame\.org"/);
 assert.match(route,/\.rpc\("ctg_pilot_editor_mark_published",/);
 assert.doesNotMatch(route.replace(/\b(?:ctg_pilot_editor_mark_published|mark_published|publishedUrl|p_published_url)\b/g,""),/published|\.from\(|\.insert\(|\.update\(|\.upsert\(/);
 const media=read("contributor-pilot/app/api/media/route.ts");
 assert.equal(media.match(/await requireFounder\(req\)/g)?.length,2);
 assert.match(media,/assertSameOrigin\(req\);[\s\S]*await requireFounder\(req\);[\s\S]*await req\.formData\(\)/);
 assert.doesNotMatch(media,/getPublicUrl|createSignedUrl|ctg-contributions-quarantine/);
});
test("uploads remain gated, private, and unscanned",()=>{
 const route=read("contributor-pilot/app/api/submit/route.ts");
 assert.match(route,/CTG_CONTRIBUTOR_PHOTOS_ENABLED/);
 assert.match(route,/ctg-contributions-quarantine/);
 assert.match(route,/ctg_pilot_attach_photo/);
 assert.match(route,/detectImageType/);
 assert.match(route,/verifyInvite\(invite\)/);
 assert.doesNotMatch(route,/getPublicUrl|createSignedUrl/);
});
test("production content and main app navigation remain unmodified",()=>{
 const route=read("app/contribute/page.tsx");
 assert.match(route,/NEXT_PUBLIC_CTG_FIXTURE_MODE/);
 const cfg=read("contributor-pilot/next.config.ts");
 assert.match(cfg,/Only a separately configured, photo-disabled CTG founder editor can build as Vercel Production/);
 assert.match(cfg,/CTG_EDITOR_PRODUCTION_ENABLED/);
 assert.match(cfg,/CTG_CONTRIBUTOR_PILOT_ENABLED/);
 assert.match(cfg,/CTG_CONTRIBUTOR_TARGET !== "development"/);
 assert.match(cfg,/CTG_CONTRIBUTOR_PHOTOS_ENABLED !== "0"/);
 assert.match(cfg,/NEXT_PUBLIC_CTG_PILOT_PHOTOS !== "0"/);
 assert.match(cfg,/CTG_CONTRIBUTOR_EDITOR_ORIGIN !== "https:\/\/editor\.celebratethegame\.org"/);
});
test("service-only RPCs reject browser roles",()=>{
 const sql=read("supabase/migrations/20261204031938_ctg_pilot_private_rpc_facade.sql");
 for(const name of ["enqueue","attach_photo","get_status","editor_queue","editor_decide"]){
  assert.match(sql,new RegExp("revoke all on function public\\.ctg_pilot_"+name));
 }
 assert.match(sql,/security definer set search_path = ''/);
 assert.match(sql,/intake_rate_windows/);
});

test("pilot enforces the founder-approved respectful and truthful contributor promise",()=>{
 const form=read("contributor-pilot/app/ContributionForm.tsx");
 const route=read("contributor-pilot/app/api/submit/route.ts");
 const policy=read("contributor-pilot/lib/server.ts");
 assert.match(form,/Celebrate generously\. Tell the truth\. Respect everyone\./);
 assert.match(form,/honest accounts of difficult history/);
 assert.match(form,/Personal attacks, put-downs/);
 assert.match(form,/mission_attested/);
 assert.match(form,/!missionAgreed/);
 assert.match(route,/fields\.mission_attested=form\.get\("mission_attested"\)==="true"/);
 assert.match(policy,/data\.mission_attested!==true/);
});

test("stable founder editor hostname requires explicit opt-in and exact same-origin requests",()=>{
 const server=read("contributor-pilot/lib/server.ts");
 assert.match(server,/const EDITOR_HOST_ORIGIN="https:\/\/editor\.celebratethegame\.org"/);
 assert.match(server,/CTG_CONTRIBUTOR_EDITOR_ORIGIN===EDITOR_HOST_ORIGIN/);
 assert.match(server,/process\.env\.CTG_CONTRIBUTOR_PILOT_ORIGIN/);
 assert.match(server,/new URL\(req\.url\)\.origin!==origin/);
 assert.match(server,/!accepted\.includes\(origin\)/);
 assert.match(server,/sec-fetch-site/);
 assert.match(server,/=== "cross-site"/);
 // Private Google identity and per-user allowlist remain mandatory on both hosts.
 assert.match(server,/await publicClient\(\)\.auth\.getUser\(token\)/);
 assert.match(server,/permitted\.includes\(user\.id\)/);
});
