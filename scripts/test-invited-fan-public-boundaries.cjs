/* eslint-disable @typescript-eslint/no-require-imports */
"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.resolve(__dirname,"..",p),"utf8");

test("public invitation alias cannot expose the private editorial interface",()=>{
 const proxy=read("contributor-pilot/proxy.ts");
 const editor=read("contributor-pilot/app/api/editor/route.ts");
 const admin=read("contributor-pilot/app/admin/page.tsx");
 const layout=read("contributor-pilot/app/layout.tsx");
 const server=read("contributor-pilot/lib/server.ts");
 assert.match(proxy,/CTG_CONTRIBUTOR_PUBLIC_INTAKE_ONLY === "1"/);
 assert.match(proxy,/\/admin\/:path\*/);
 assert.match(proxy,/\/api\/editor\/:path\*/);
 assert.match(proxy,/status: 404/);
 assert.match(editor,/CTG_CONTRIBUTOR_PUBLIC_INTAKE_ONLY==="1"/);
 assert.match(editor,/status:404/);
 assert.match(admin,/CTG_CONTRIBUTOR_PUBLIC_INTAKE_ONLY==="1"/);
 assert.match(admin,/notFound\(\)/);
 assert.match(layout,/!publicIntakeOnly&&<Link href="\/admin">/);
 assert.match(server,/export async function requireFounder/);
 assert.match(server,/CTG_CONTRIBUTOR_PUBLIC_INTAKE_ONLY==="1"/);
});
test("invited-fan intake requires preview and expiring invitation; photos never enabled",()=>{
 const server=read("contributor-pilot/lib/server.ts");
 const submit=read("contributor-pilot/app/api/submit/route.ts");
 const config=read("contributor-pilot/next.config.ts");
 assert.match(server,/p\.VERCEL_ENV!=="preview"/);
 assert.match(server,/CTG_CONTRIBUTOR_INVITE_EXPIRES_AT/);
 assert.match(server,/Date\.now\(\)>=Date\.parse\(expires\)/);
 assert.match(server,/CTG_CONTRIBUTOR_PHOTOS_ENABLED==="1"/);
 assert.match(submit,/Photograph submissions are not available in this invited pilot/);
 assert.match(config,/may never deploy as Vercel Production/);
 assert.match(config,/public invitation surface must be a photo-disabled Vercel Preview only/);
 const deployments=JSON.parse(read("vercel.json")).git.deploymentEnabled;
 assert.equal(deployments["feature/ctg-pilot-invited-fans-2026-12-04"],false);
});
test("mission, origin, token hashing, and rate limits remain enforced",()=>{
 const server=read("contributor-pilot/lib/server.ts");
 const submit=read("contributor-pilot/app/api/submit/route.ts");
 const form=read("contributor-pilot/app/ContributionForm.tsx");
 for(const s of ["assertSameOrigin(req)","verifyInvite(invite)","visitorDigest(req)","newStatusToken()","validateContribution(fields)"])assert.ok(submit.includes(s),s);
 assert.match(server,/data\.mission_attested!==true/);
 assert.match(form,/mission_attested/);
 assert.match(server,/timingSafeEqual/);
 assert.match(server,/createHmac/);
 const rpc=read("supabase/migrations/20261204031938_ctg_pilot_private_rpc_facade.sql");
 assert.match(rpc,/if n > 6 then raise exception 'Submission limit reached'/);
});
