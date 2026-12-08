// Integration smoke test for a fixture-only Next.js server.
// It uses no database credentials and verifies that real pledge requests are blocked.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const port = 34000 + Math.floor(Math.random() * 1000);
const base = `http://127.0.0.1:${port}`;
const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port), "-H", "127.0.0.1"], {
  env: { ...process.env, CTG_PREVIEW_FIXTURES: "1" },
  stdio: ["ignore", "pipe", "pipe"],
});
let output = "";
child.stdout.on("data", chunk => { output += chunk.toString(); });
child.stderr.on("data", chunk => { output += chunk.toString(); });
try {
  let ready = false;
  for (let attempt = 0; attempt < 45; attempt++) {
    if (child.exitCode !== null) break;
    try {
      const response = await fetch(base + "/pledge", { signal: AbortSignal.timeout(2500) });
      if (response.ok) { ready = true; break; }
    } catch { /* startup */ }
    await delay(600);
  }
  assert.ok(ready, "Fixture Next server failed to start: " + output.slice(-1800));

  const page = await fetch(base + "/pledge");
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /Take the Celebrate The Game Pledge/);
  assert.match(html, /I pledge to cheer for the teams I love and welcome every fan/);
  // The read-only preview must expose all schools, including those absent
  // from the older 102-school sample. No database credentials are used.
  for (const name of ["Boise State University", "University of Notre Dame", "Wake Forest University"]) {
    assert.ok(html.includes(name), "Complete preview school catalog is missing " + name);
  }
  assert.match(html, /Design preview only/);

  const count = await fetch(base + "/api/pledge");
  assert.equal(count.status, 503, "fixture cannot read development count");
  const submit = await fetch(base + "/api/pledge", { method: "POST", headers: { origin: base } });
  assert.equal(submit.status, 503, "fixture cannot record affirmation");
  assert.equal(submit.headers.get("set-cookie"), null, "blocked submission must not set pledge receipt");
  const teams = await fetch(base + "/api/pledge/teams", { method: "POST", headers: { origin: base, "content-type": "application/json" }, body: JSON.stringify({slugs:["byu"]}) });
  assert.equal(teams.status, 503, "fixture cannot save favorite teams");
  const privateName = await fetch(base + "/api/pledge/name", {
    method: "POST", headers: { origin: base, "content-type": "application/json" },
    body: JSON.stringify({ displayName: "Private Sample" }),
  });
  assert.equal(privateName.status, 503, "fixture cannot collect or store private names");
  assert.equal(privateName.headers.get("set-cookie"), null, "fixture cannot set pledge name cookie");


  console.log("Fixture HTTP smoke PASS: pledge page is readable; count, submission, teams, and optional names remain blocked.");
} finally {
  child.kill("SIGTERM");
}
