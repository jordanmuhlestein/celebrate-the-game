/* eslint-disable @typescript-eslint/no-require-imports -- Node native tests. */
"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const root=path.resolve(__dirname,"..");
const read=name=>fs.readFileSync(path.join(root,name),"utf8");
test("the published analytics UI fetches real data only for signed-in founder",()=>{
  const ui=read("app/admin/analytics/analytics-client.tsx");
  assert.match(ui,/\/api\/editor\/analytics-live\?days=/);
  assert.match(ui,/if \(!jwt \|\| demoOnly\)/);
  assert.match(ui,/Authorization: \`Bearer \$\{jwt\}\`/);
  assert.match(ui,/LIVE · VERIFIED WEB ANALYTICS/);
  assert.match(ui,/No sample figures will be shown as actual traffic/);
  assert.match(ui,/source === "vercel"/);
  assert.match(ui,/Not measured by aggregate page views/);
  assert.match(ui,/demoOnly && <option value="90">/);
  assert.doesNotMatch(ui,/NEXT_PUBLIC_CTG_VERCEL_WEB_ANALYTICS_TOKEN/);
});
test("the private real-data API reads token server-side and preserves no-store authorization",()=>{
  const api=read("app/api/editor/analytics-live/route.ts");
  assert.match(api,/await requireFounder\(req\)/);
  assert.match(api,/CTG_VERCEL_WEB_ANALYTICS_TOKEN/);
  assert.match(api,/https:\/\/api\.vercel\.com\/v1\/query\/web-analytics\/visits\//);
  assert.match(api,/headers:noStore/);
  assert.doesNotMatch(api,/process\.env\.NEXT_PUBLIC_CTG_VERCEL/);
  assert.doesNotMatch(api,/\.insert\(|\.update\(|\.from\(/);
});
