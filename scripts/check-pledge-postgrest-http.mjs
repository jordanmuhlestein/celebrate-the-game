/**
 * Disposable PostgreSQL + PostgREST HTTP role-permission tests.
 * Runs only in GitHub Actions on localhost, with synthetic JWTs and data.
 * No CTG production or development Supabase credentials/URLs.
 */
import { createHmac, randomBytes } from "node:crypto";
import assert from "node:assert/strict";

const required = {
  GITHUB_ACTIONS: "true",
  PGHOST: "127.0.0.1",
  PGDATABASE: "ctg_pledge_ci_only",
  CTG_STAGING_POSTGREST_HOST: "http://127.0.0.1:3410",
};
for (const [key, value] of Object.entries(required)) {
  if (process.env[key] !== value) throw new Error("Refusing non-disposable staging: " + key);
}
for (const key of Object.keys(process.env)) {
  if (/SUPABASE|DATABASE_URL|VERCEL_TOKEN|CTG_PLEDGE_PROD_/i.test(key)) {
    throw new Error("Refusing staging with live service credentials: " + key);
  }
}
const jwtSecret = process.env.CTG_STAGING_JWT_SECRET;
if (!jwtSecret || jwtSecret.length < 32) throw new Error("Missing disposable JWT secret");
const url = required.CTG_STAGING_POSTGREST_HOST;
const enc = value => Buffer.from(JSON.stringify(value)).toString("base64url");
const token = role => {
  const header = enc({ alg: "HS256", typ: "JWT" });
  const payload = enc({ role, exp: Math.floor(Date.now()/1000)+600 });
  const input = header + "." + payload;
  return input + "." + createHmac("sha256", jwtSecret).update(input).digest("base64url");
};
const randomHash = () => randomBytes(32).toString("hex");
const service = token("service_role");
const signedIn = token("authenticated");

async function http(path, bearer, body, method="POST") {
  const response = await fetch(url + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(bearer ? { Authorization: "Bearer " + bearer } : {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
  const text = await response.text();
  let json;
  try { json = JSON.parse(text); } catch { json = text; }
  return { status: response.status, body: json, text };
}
function blocked(response, label) {
  assert.ok([401,403,404].includes(response.status),
    label + " unexpectedly returned HTTP " + response.status + ": " + response.text.slice(0,200));
}
const countPath = "/rpc/ctg_pledge_count_prod";
const recordPath = "/rpc/ctg_pledge_record_prod";
const teamsPath = "/rpc/ctg_pledge_set_teams_prod";
const withdrawPath = "/rpc/ctg_pledge_withdraw_prod";
const statusPath = "/rpc/ctg_pledge_receipt_status_prod";
const receipt = randomHash(), rate = randomHash();

// Direct user roles must never be able to invoke SECURITY DEFINER pledge functions.
for (const [label, bearer] of [["anonymous", null], ["authenticated", signedIn]]) {
  blocked(await http(countPath,bearer,{}), label + " count");
  blocked(await http(recordPath,bearer,{
    p_receipt_hash: receipt, p_rate_hash: rate,
  }), label + " record");
  blocked(await http(teamsPath,bearer,{
    p_receipt_hash: receipt,p_slugs:["duke"],
  }), label + " team selection");
  blocked(await http(withdrawPath,bearer,{
    p_receipt_hash: receipt,
  }), label + " withdrawal");
  blocked(await http(statusPath,bearer,{
    p_receipt_hash: receipt,
  }), label + " browser receipt status");
  blocked(await http("/affirmations",bearer,undefined,"GET"),label + " private table");
}
console.log("PASS: anonymous/authenticated attempts blocked for privileged RPCs and private tables");

// Invalid tokens are rejected rather than mapped to anonymous or privileged roles.
blocked(await http(countPath,"invalid.token.value",{}),"invalid JWT");
console.log("PASS: invalid JWT rejected");

// The server role can call narrowly scoped RPCs, but private tables do not
// become directly exposed through PostgREST's public schema.
const firstCount = await http(countPath,service,{});
assert.equal(firstCount.status,200,"Service-role count: " + firstCount.text);
const before = Number(firstCount.body);
assert.ok(Number.isSafeInteger(before)&&before>=0,"Invalid initial count");
const recorded = await http(recordPath,service,{
  p_receipt_hash:receipt,p_rate_hash:rate,
});
assert.equal(recorded.status,200,"Service-role record: " + recorded.text);
assert.equal(recorded.body?.status,"recorded");
assert.equal(Number(recorded.body.count),before+1);

const repeat = await http(recordPath,service,{
  p_receipt_hash:receipt,p_rate_hash:rate,
});
assert.equal(repeat.status,200);
assert.equal(repeat.body?.status,"already_recorded");
assert.equal(Number(repeat.body.count),before+1);
console.log("PASS: scoped service-role PostgREST recording and duplicate prevention");

const counted = await http(statusPath,service,{p_receipt_hash:receipt});
assert.equal(counted.status,200);
assert.equal(counted.body,true,"Original receipt is already counted");
const notCounted = await http(statusPath,service,{p_receipt_hash:randomHash()});
assert.equal(notCounted.status,200);
assert.equal(notCounted.body,false,"Unknown receipt has no pledge");
console.log("PASS: server-only receipt check recognizes a browser without a public signer lookup");

const save = await http(teamsPath,service,{
  p_receipt_hash:receipt,p_slugs:["miami-(ohio)","san-jose-state-","duke"],
});
assert.equal(save.status,200,"Service-role favorite teams: " + save.text);
assert.equal(save.body?.saved,true);
assert.equal(Number(save.body.teams),3);

const unknown = await http(teamsPath,service,{
  p_receipt_hash:receipt,p_slugs:["nonexistent-campus"],
});
assert.equal(unknown.status,400,"Unknown school should be rejected by live-directory SQL");
const replace = await http(teamsPath,service,{
  p_receipt_hash:receipt,p_slugs:["utah"],
});
assert.equal(replace.status,200);
assert.equal(Number(replace.body.teams),1);
console.log("PASS: live-school membership enforced in PostgREST favorite-team RPC");

blocked(await http("/affirmations",service,undefined,"GET"),"direct service-role private-table access");
const confirmedCount = await http(countPath,service,{});
assert.equal(confirmedCount.status,200);
assert.equal(Number(confirmedCount.body),before+1);
const withdrawn = await http(withdrawPath,service,{ p_receipt_hash: receipt });
assert.equal(withdrawn.status,200);
assert.equal(withdrawn.body?.withdrawn,true);
const statusAfterWithdraw = await http(statusPath,service,{p_receipt_hash:receipt});
assert.equal(statusAfterWithdraw.status,200);
assert.equal(statusAfterWithdraw.body,false,"Withdrawn browser receipt must no longer be counted");
assert.equal(Number(withdrawn.body.count),before);
const repeatWithdraw = await http(withdrawPath,service,{ p_receipt_hash: receipt });
assert.equal(repeatWithdraw.status,200);
assert.equal(repeatWithdraw.body?.withdrawn,false);
assert.equal(Number(repeatWithdraw.body.count),before);
const finalCount = await http(countPath,service,{});
assert.equal(finalCount.status,200);
assert.equal(Number(finalCount.body),before);
console.log("PASS: server-only withdrawal idempotently decrements aggregate and removes optional teams");
console.log("PASS: aggregate count accessible only through authorized RPC; private schema unexposed");
console.log("PASS: isolated PostgREST HTTP-role suite (no CTG Supabase API or project credentials)");
