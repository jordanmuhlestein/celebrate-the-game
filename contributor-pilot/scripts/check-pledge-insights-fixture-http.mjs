/**
 * HTTP smoke test: an unconfigured editor NEVER discloses preview names.
 * Uses a locally built Next.js app without credentials, with both preview
 * switches intentionally set so the server auth boundary is actually checked.
 */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout as pause } from "node:timers/promises";
const port = 39000 + Math.floor(Math.random()*500);
const origin = "http://127.0.0.1:" + port;
const env = {
  ...process.env,
  CTG_CONTRIBUTOR_PILOT_ENABLED: "0",
  CTG_PLEDGE_INSIGHTS_PREVIEW_FIXTURE: "1",
  VERCEL_ENV: "preview",
};
for(const name of Object.keys(env)) {
  if (/SERVICE_ROLE|SUPABASE_SERVICE|VERCEL_TOKEN|CTG_PLEDGE_PROD_/i.test(name)) {
    throw new Error("Refuse secrets in fixture-only HTTP smoke");
  }
}
const child = spawn(process.execPath,
  ["node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p",String(port)],
  {env,stdio:["ignore","pipe","pipe"]});
let logs="";
for(const stream of [child.stdout,child.stderr]) {
  stream.on("data",part=>{logs=(logs+part.toString()).slice(-2000);});
}
try {
  let ready=false;
  for(let i=0;i<70;i++) {
    if(child.exitCode!==null)break;
    try {
      const x=await fetch(origin+"/admin/pledge-insights",{signal:AbortSignal.timeout(1500)});
      if(x.status===200){ready=true;break;}
    }catch{}
    await pause(400);
  }
  assert.ok(ready,"Local preview failed to start: "+logs);
  const page=await fetch(origin+"/admin/pledge-insights");
  assert.equal(page.status,200);
  const html=await page.text();
  assert.match(html,/Pledge/);
  assert.doesNotMatch(html,/Alex Example|Morgan Example|Taylor Example/);
  const denied=await fetch(origin+"/api/editor/pledge-insights");
  assert.ok([401,403,503].includes(denied.status),
    "Unauthenticated preview unexpectedly returned "+denied.status);
  const response=await denied.text();
  assert.doesNotMatch(response,/fictional-preview|Alex Example|Morgan Example|Taylor Example/);
  assert.match(denied.headers.get("cache-control")||"",/no-store/);
  const fake=await fetch(origin+"/api/editor/pledge-insights",{
    headers:{Authorization:"Bearer invalid.token.fake"},
  });
  assert.ok([401,403,503].includes(fake.status));
  assert.doesNotMatch(await fake.text(),/Alex Example|Morgan Example|Taylor Example/);
  const post=await fetch(origin+"/api/editor/pledge-insights",{method:"POST"});
  assert.equal(post.status,405);
  console.log("PASS: no unauthenticated/fake bearer access to Pledge Insights names; preview API off");
}finally {
  child.kill("SIGTERM");
}
