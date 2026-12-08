// Explicit, locally run, development-only live HTTP integration check.
// Requires private DEV-ONLY environment variables (see docs/pledge/DEVELOPMENT.md).
// Never runs in CI or Vercel and deletes only the synthetic pledge it creates.
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { createClient } from "@supabase/supabase-js";

const DEV_URL = "https://wkgyajmdxygnbfwxdgrz.supabase.co";
assert.equal(process.env.CTG_PLEDGE_DEV_SUPABASE_URL, DEV_URL, "Requires exact development database");
assert.equal(process.env.CTG_PLEDGE_DEV_WRITES_ENABLED, "1", "Requires explicit development opt-in");
assert.ok((process.env.CTG_PLEDGE_DEV_SERVICE_ROLE_KEY || "").length > 20, "Development key missing");
assert.ok((process.env.CTG_PLEDGE_DEV_HASH_SECRET || "").length >= 32, "HMAC secret missing");
assert.notEqual(process.env.VERCEL, "1", "Run locally, never on Vercel");
assert.notEqual(process.env.VERCEL_ENV, "production", "Production is forbidden");
assert.notEqual(process.env.CTG_PREVIEW_FIXTURES, "1", "Fixture mode cannot record pledges");

const port = 34560;
const base = `http://127.0.0.1:${port}`;
const db = createClient(DEV_URL, process.env.CTG_PLEDGE_DEV_SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const hmac = (value) => createHmac("sha256", process.env.CTG_PLEDGE_DEV_HASH_SECRET).update(value).digest("hex");
const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", "-H", "127.0.0.1", "-p", String(port)], {
  env: { ...process.env, CTG_PREVIEW_FIXTURES: "0", VERCEL_ENV: "" },
  stdio: ["ignore", "pipe", "pipe"],
});
let childOutput = "";
child.stdout.on("data", chunk => { childOutput = (childOutput + chunk.toString()).slice(-1500); });
child.stderr.on("data", chunk => { childOutput = (childOutput + chunk.toString()).slice(-1500); });
let receiptHash = null;
const rateHashes = [];
try {
  let up = false;
  for (let i = 0; i < 70; i++) {
    if (child.exitCode !== null) break;
    try {
      const r = await fetch(base + "/pledge", { signal: AbortSignal.timeout(2500) });
      if (r.ok) { up = true; break; }
    } catch { /* server startup */ }
    await delay(600);
  }
  assert.ok(up, "Development server did not start: " + childOutput);

  const countBeforeResponse = await fetch(base + "/api/pledge");
  assert.equal(countBeforeResponse.status, 200, "Gated development endpoint is not enabled");
  const countBefore = (await countBeforeResponse.json()).count;
  assert.ok(Number.isSafeInteger(countBefore), "Invalid starting counter");

  const withoutOrigin = await fetch(base + "/api/pledge", { method: "POST" });
  assert.equal(withoutOrigin.status, 403, "Missing Origin must be rejected");
  const forgedOrigin = await fetch(base + "/api/pledge", { method: "POST", headers: { Origin: "http://example.org" } });
  assert.equal(forgedOrigin.status, 403, "Cross-origin pledge must be rejected");

  const submit = await fetch(base + "/api/pledge", {
    method: "POST",
    headers: { Origin: base, "Content-Type": "application/json" },
  });
  assert.equal(submit.status, 200, "First pledge HTTP call failed");
  const first = await submit.json();
  assert.equal(first.status, "recorded");
  assert.equal(first.count, countBefore + 1);
  const setCookie = submit.headers.get("set-cookie") || "";
  assert.match(setCookie, /ctg_pledge_receipt_dev=[a-f0-9]{64}/);
  assert.match(setCookie.toLowerCase(), /httponly/);
  assert.match(setCookie.toLowerCase(), /samesite=lax/);
  const receipt = setCookie.match(/ctg_pledge_receipt_dev=([a-f0-9]{64})/)[1];
  receiptHash = hmac("receipt:" + receipt);
  const cookieHeader = `ctg_pledge_receipt_dev=${receipt}`;

  const repeat = await fetch(base + "/api/pledge", {
    method: "POST", headers: { Origin: base, Cookie: cookieHeader },
  });
  assert.equal(repeat.status, 200);
  const second = await repeat.json();
  assert.equal(second.status, "already_recorded");
  assert.equal(second.count, first.count);

  // Optional founder-visible name is a separate, post-pledge choice.
  // Name must never be returned from the endpoint or become public data.
  const nameNoOrigin = await fetch(base + "/api/pledge/name", {
    method: "POST", headers: { Cookie: cookieHeader, "Content-Type": "application/json" },
    body: JSON.stringify({ displayName: "Development Sample" }),
  });
  assert.equal(nameNoOrigin.status, 403);
  const nameNoReceipt = await fetch(base + "/api/pledge/name", {
    method: "POST", headers: { Origin: base, "Content-Type": "application/json" },
    body: JSON.stringify({ displayName: "Development Sample" }),
  });
  assert.equal(nameNoReceipt.status, 401);
  const nameInvalid = await fetch(base + "/api/pledge/name", {
    method: "POST", headers: { Origin: base, Cookie: cookieHeader, "Content-Type": "application/json" },
    body: JSON.stringify({ displayName: "<script>" }),
  });
  assert.equal(nameInvalid.status, 400);
  const savedName = await fetch(base + "/api/pledge/name", {
    method: "POST", headers: { Origin: base, Cookie: cookieHeader, "Content-Type": "application/json" },
    body: JSON.stringify({ displayName: " Development Sample " }),
  });
  assert.equal(savedName.status, 200, "Optional name save failed");
  assert.deepEqual(await savedName.json(), { saved: true, hasName: true });
  const clearedName = await fetch(base + "/api/pledge/name", {
    method: "POST", headers: { Origin: base, Cookie: cookieHeader, "Content-Type": "application/json" },
    body: JSON.stringify({ displayName: "" }),
  });
  assert.equal(clearedName.status, 200, "Optional name removal failed");
  assert.deepEqual(await clearedName.json(), { saved: true, hasName: false });

  const team = await fetch(base + "/api/pledge/teams", {
    method: "POST",
    headers: { Origin: base, Cookie: cookieHeader, "Content-Type": "application/json" },
    body: JSON.stringify({ slugs: ["duke", "utah", "duke"] }),
  });
  assert.equal(team.status, 200, "Valid favorite-school save failed");
  assert.equal((await team.json()).teams, 2);
  const invalidTeam = await fetch(base + "/api/pledge/teams", {
    method: "POST",
    headers: { Origin: base, Cookie: cookieHeader, "Content-Type": "application/json" },
    body: JSON.stringify({ slugs: ["a-school-that-does-not-exist"] }),
  });
  assert.equal(invalidTeam.status, 400, "Unknown school must be rejected");
  // Real school-directory URLs can contain punctuation or trailing hyphens.
  // The API and development database must accept exact canonical fixture slugs.
  const canonical = await fetch(base + "/api/pledge/teams", {
    method: "POST",
    headers: { Origin: base, Cookie: cookieHeader, "Content-Type": "application/json" },
    body: JSON.stringify({ slugs: ["san-jose-state-", "miami-(ohio)", "nevada---las-vegas"] }),
  });
  assert.equal(canonical.status, 200, "Canonical punctuated school slugs must be accepted");
  assert.equal((await canonical.json()).teams, 3);

  const newlyCovered = await fetch(base + "/api/pledge/teams", {
    method: "POST",
    headers: { Origin: base, Cookie: cookieHeader, "Content-Type": "application/json" },
    body: JSON.stringify({ slugs: ["boise-state", "notre-dame", "wake-forest"] }),
  });
  assert.equal(newlyCovered.status, 200, "Schools formerly absent from preview fixtures must save");
  assert.equal((await newlyCovered.json()).teams, 3);

  const replace = await fetch(base + "/api/pledge/teams", {
    method: "POST",
    headers: { Origin: base, Cookie: cookieHeader, "Content-Type": "application/json" },
    body: JSON.stringify({ slugs: ["ohio-state"] }),
  });
  assert.equal(replace.status, 200);
  assert.equal((await replace.json()).teams, 1);
  const end = await fetch(base + "/api/pledge");
  assert.equal((await end.json()).count, countBefore + 1);
  console.log("Development HTTP integration PASS: recording, duplicate prevention, counter, cookies, CSRF and favorite-school handling.");
} finally {
  if (receiptHash) {
    const sourceCandidates = ["127.0.0.1", "::1", "unknown"];
    for (const hour of [Math.floor(Date.now() / 3600000), Math.floor(Date.now() / 3600000) - 1]) {
      for (const ip of sourceCandidates) rateHashes.push(hmac(`hour:${hour}:ip:${ip}`));
    }
    try {
      // Clean up only the exact synthetic receipt. Rate-limit rows from this test
      // are removed separately; the normal 48-hour retention rule is a fallback.
      for (const [index, rateHash] of rateHashes.entries()) {
        const { error } = await db.rpc("ctg_pledge_cleanup_test_dev", {
          p_receipt_hash: receiptHash, p_rate_hash: rateHash,
        });
        if (error) throw error;
      }
      console.log("Synthetic pledge removed from development database.");
    } catch {
      process.exitCode = 1;
      console.error("TEST CLEANUP FAILED: remove the synthetic receipt manually in the development project.");
    }
  }
  child.kill("SIGTERM");
}
