/**
 * Isolated PostgreSQL 17 / GitHub Actions service verification.
 * No production or development Supabase databases, credentials, or network.
 * The proposed production SQL remains unmodified and guarded in Git.
 */
import { readFileSync } from "node:fs";
import { spawnSync, execFile } from "node:child_process";
import { promisify } from "node:util";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";

const execAsync = promisify(execFile);
const env = { ...process.env };
if (env.GITHUB_ACTIONS !== "true" || env.PGHOST !== "127.0.0.1" ||
    env.PGPORT !== "5432" || env.PGDATABASE !== "ctg_pledge_ci_only" ||
    env.PGUSER !== "postgres" || !env.PGPASSWORD) {
  throw new Error("REFUSED: disposable GitHub Actions PostgreSQL required");
}
for (const key of Object.keys(env)) {
  if (/SUPABASE|VERCEL_TOKEN|DATABASE_URL|^(?:CTG_PLEDGE|POSTGRES)_/i.test(key)) {
    throw new Error("REFUSED: live project credentials in isolated DB environment");
  }
}
const filename = "docs/pledge/PROPOSED-PRODUCTION-SCHEMA.sql";
const original = readFileSync(filename, "utf8");
const guard = /BEGIN;\s*DO \$blocked\$[\s\S]*?\$blocked\$;/;
assert.match(original, guard);
assert.match(original, /REVIEW ONLY: production pledge schema has NOT been approved for execution/);
assert.match(original, /\bCOMMIT;\s*$/);
function psql(sql, { expectFailure = false, fromFile = false } = {}) {
  const args = ["--no-psqlrc", "-X", "-A", "-t", "-v", "ON_ERROR_STOP=1",
    fromFile ? "-f" : "-c", sql];
  const r = spawnSync("psql", args, { env, encoding:"utf8", timeout:45000, maxBuffer:250000 });
  if (r.error) throw r.error;
  if (expectFailure) {
    assert.notEqual(r.status, 0, "Expected PostgreSQL error: " + sql.slice(0,90));
    return (r.stderr ?? "") + (r.stdout ?? "");
  }
  assert.equal(r.status, 0, (r.stderr ?? "") + " SQL: " + sql.slice(0,180));
  return (r.stdout ?? "").trim().split("\n").at(-1);
}
async function concurrent(sqlStatements) {
  return Promise.all(sqlStatements.map(async sql => {
    const { stdout } = await execAsync("psql",
      ["--no-psqlrc", "-X", "-A", "-t", "-v", "ON_ERROR_STOP=1", "-c", sql],
      {env,timeout:45000,maxBuffer:250000});
    return JSON.parse(stdout.trim().split("\n").at(-1));
  }));
}
const hash = () => randomBytes(32).toString("hex");
const ary = slugs => "ARRAY[" + slugs.map(x => "'" + x + "'").join(",") + "]::text[]";
const recordSql = (receipt,source) => "select public.ctg_pledge_record_prod('" + receipt + "','" + source + "')";
const teamsSql = (receipt,slugs) => "select public.ctg_pledge_set_teams_prod('" + receipt + "'," + ary(slugs) + ")";
const withdrawSql = receipt => "select public.ctg_pledge_withdraw_prod('" + receipt + "')";
const receiptStatusSql = receipt => "select public.ctg_pledge_receipt_status_prod('" + receipt + "')";
const queryJson = sql => JSON.parse(psql(sql));
const fails = (sql, regex) => assert.match(psql(sql,{expectFailure:true}),regex);

assert.match(psql("show server_version"),/^17\./);
assert.equal(psql("select current_database()"),"ctg_pledge_ci_only");
assert.equal(psql("select count(*) from pg_namespace where nspname='ctg_pledge'"),"0");
assert.match(psql(filename,{expectFailure:true,fromFile:true}),/REVIEW ONLY: production pledge schema has NOT been approved for execution/);

assert.equal(psql("select count(*) from pg_namespace where nspname='ctg_pledge'"),"0");
console.log("PASS 1: original guarded SQL cannot be installed");
psql("create role anon nologin; create role authenticated nologin; create role service_role nologin");
psql("create table public.schools (\"SchoolSlug\" text primary key, \"SchoolName\" text not null)");
psql("insert into public.schools values ('duke','Duke'),('utah','Utah'),('boise-state','Boise State'),('notre-dame','Notre Dame'),('miami-(ohio)','Miami'),('san-jose-state-','San Jose State'),('nevada---las-vegas','UNLV'),('wake-forest','Wake Forest')");
const staged = original.replace(guard,"").replace(/\bCOMMIT;\s*$/,"");
assert.ok(staged.includes("CREATE SCHEMA ctg_pledge;") && !staged.includes("DO $blocked$"));
psql("BEGIN;\n"+staged+"\nCOMMIT;");
assert.equal(psql("select count(*) from pg_namespace where nspname='ctg_pledge'"),"1");
console.log("PASS 2: isolated PostgreSQL 17 installed the reviewed proposal");
for (const role of ["anon","authenticated"]) {
  for (const sig of ["public.ctg_pledge_count_prod()",
    "public.ctg_pledge_record_prod(text,text)","public.ctg_pledge_set_teams_prod(text,text[])",
    "public.ctg_pledge_withdraw_prod(text)", "public.ctg_pledge_receipt_status_prod(text)"]) {
    assert.equal(psql("select has_function_privilege('"+role+"','"+sig+"','EXECUTE')"),"f");
  }
  fails("set role "+role+"; select * from ctg_pledge.affirmations",/permission denied/);
  fails("set role "+role+"; select public.ctg_pledge_count_prod()",/permission denied/);
}
for(const sig of ["public.ctg_pledge_count_prod()",
  "public.ctg_pledge_record_prod(text,text)","public.ctg_pledge_set_teams_prod(text,text[])",
    "public.ctg_pledge_withdraw_prod(text)", "public.ctg_pledge_receipt_status_prod(text)"]) {
  assert.equal(psql("select has_function_privilege('service_role','"+sig+"','EXECUTE')"),"t");
}
for(const table of ["affirmations","favorite_schools","rate_windows"]) {
  assert.equal(psql("select c.relrowsecurity from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='ctg_pledge' and c.relname='"+table+"'"),"t");
}
assert.equal(psql("set role service_role; select public.ctg_pledge_count_prod()"),"0");
console.log("PASS 3: real database roles, grants and RLS");
const receipt=hash(), rate=hash();
assert.equal(psql(receiptStatusSql(receipt)),"f","Unrecorded browser receipt must not be counted");
assert.deepEqual(queryJson(recordSql(receipt,rate)),{status:"recorded",count:1});
assert.equal(psql(receiptStatusSql(receipt)),"t","Recorded browser receipt is recognized");
assert.deepEqual(queryJson(recordSql(receipt,rate)),{status:"already_recorded",count:1});
assert.deepEqual(queryJson(teamsSql(receipt,["miami-(ohio)","san-jose-state-","nevada---las-vegas"])),{saved:true,teams:3});
assert.deepEqual(queryJson(teamsSql(receipt,["duke","utah"])),{saved:true,teams:2});
fails(teamsSql(receipt,["unknown-school"]),/not in the current directory/);
assert.equal(psql("select count(*) from ctg_pledge.favorite_schools where receipt_hash='"+receipt+"'"),"2");
fails(teamsSql(receipt,Array(13).fill("duke")),/Invalid team selection/);
psql('delete from public.schools where "SchoolSlug" = '+"'wake-forest'");
fails(teamsSql(receipt,["wake-forest"]),/not in the current directory/);
psql("insert into public.schools values ('wake-forest','Wake Forest')");
console.log("PASS 4: canonical slugs, replacement, invalid and dynamic live membership");

assert.equal(psql("select count(*) from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='ctg_pledge' and c.relname='signer_names'"),"0");
assert.equal(psql("select count(*) from pg_proc where proname='ctg_pledge_set_name_prod'"),"0");
console.log("PASS: revised anonymous schema exposes no signer-name table or save-name function");

const sameReceipt=hash(), sameRate=hash();
const duplicate=await concurrent(Array.from({length:16},()=>recordSql(sameReceipt,sameRate)));
assert.equal(duplicate.filter(x=>x.status==="recorded").length,1);
assert.equal(duplicate.filter(x=>x.status==="already_recorded").length,15);
assert.equal(psql("select count(*) from ctg_pledge.affirmations where receipt_hash='"+sameReceipt+"'"),"1");
assert.equal(psql("select attempts from ctg_pledge.rate_windows where rate_hash='"+sameRate+"'"),"1",
  "Duplicate receipts must not consume shared-IP rate limit attempts");
const crossRateDuplicates=await concurrent(Array.from({length:16},()=>recordSql(sameReceipt,hash())));
assert.equal(crossRateDuplicates.filter(x=>x.status==="already_recorded").length,16,
  "An existing receipt must be idempotent even across concurrent new source buckets");
assert.equal(psql("select count(*) from ctg_pledge.affirmations where receipt_hash='"+sameReceipt+"'"),"1");
console.log("PASS 5: concurrent duplicate receipts do not inflate count or exhaust rate limits");
const sharedRate=hash();
const limited=await concurrent(Array.from({length:15},()=>recordSql(hash(),sharedRate)));
assert.equal(limited.filter(x=>x.status==="recorded").length,15);
assert.equal(limited.filter(x=>x.status==="rate_limited").length,0);
assert.equal(psql("select public.ctg_pledge_count_prod()"),"17");
console.log("PASS 6: 15 concurrent new receipts on a shared network are all recorded under approved 250/hour policy");
const groups=[["duke","utah","boise-state"],["notre-dame","miami-(ohio)"]];
const replacements=await concurrent(groups.map(g=>teamsSql(receipt,g)));
assert.ok(replacements.every(x=>x.saved===true));
const result=psql("select string_agg(school_slug,',' order by school_slug) from ctg_pledge.favorite_schools where receipt_hash='"+receipt+"'");
assert.ok(groups.map(g=>g.slice().sort().join(",")).includes(result),
 "Racing favorite-team updates produced an inconsistent mixed result: "+result);
console.log("PASS 7: simultaneous favorite-team replacements remain atomic");

// Prove the separate cron plan refuses execution without authorization,
// even on a disposable database. Then exercise ONLY its SQL deletion body.
const retentionFile = "docs/pledge/PROPOSED-HOURLY-RATE-RETENTION.sql";
const retention = readFileSync(retentionFile, "utf8");
assert.match(retention, /BEGIN;\s*DO \$blocked\$/);
assert.match(psql(retentionFile, { expectFailure: true, fromFile: true }),
  /REVIEW ONLY: pledge rate-window retention schedule has NOT been approved/);
assert.equal(psql("select count(*) from pg_extension where extname='pg_cron'"), "0");
const cleanupSql = retention.match(/\$job\$\s*(DELETE FROM ctg_pledge\.rate_windows[\s\S]*?;)\s*\$job\$/)?.[1];
assert.ok(cleanupSql, "Cron proposal must contain the narrow rate-window deletion statement");
assert.doesNotMatch(cleanupSql, /affirmations|favorite_schools/);
const oldBucket = hash(), recentBucket = hash();
psql("insert into ctg_pledge.rate_windows(rate_hash,window_start,attempts) values " +
  "('" + oldBucket + "', now() - interval '55 hours', 2), " +
  "('" + recentBucket + "', now() - interval '2 hours', 4)");
const pledgeCountBefore = psql("select count(*) from ctg_pledge.affirmations");
const favoriteCountBefore = psql("select count(*) from ctg_pledge.favorite_schools");
psql(cleanupSql);
assert.equal(psql("select count(*) from ctg_pledge.rate_windows where rate_hash='" + oldBucket + "'"), "0");
assert.equal(psql("select attempts from ctg_pledge.rate_windows where rate_hash='" + recentBucket + "'"), "4");
assert.equal(psql("select count(*) from ctg_pledge.affirmations"), pledgeCountBefore);
assert.equal(psql("select count(*) from ctg_pledge.favorite_schools"), favoriteCountBefore);
console.log("PASS 8: guarded cron proposal stays uninstalled and its cleanup deletes only expired rate buckets");

// The founder-approved 250/hour limit must work in the actual guarded
// production proposal. Do not silently replace the database function in CI.
assert.match(staged, /IF v_attempts > 250 THEN/);
const networkHash = hash();
const scenarioJson = psql(
  "WITH attempts AS MATERIALIZED (SELECT public.ctg_pledge_record_prod(" +
  "md5(i::text) || md5(i::text || ':pledge'), '" + networkHash + "') AS result " +
  "FROM generate_series(1,260) AS x(i)), " +
  "statuses AS (SELECT result->>'status' AS status, count(*)::int AS n FROM attempts GROUP BY 1) " +
  "SELECT jsonb_object_agg(status,n) FROM statuses");
assert.deepEqual(JSON.parse(scenarioJson), { recorded: 250, rate_limited: 10 });
assert.equal(psql("select public.ctg_pledge_count_prod()"), String(Number(pledgeCountBefore) + 250));
assert.equal(queryJson("select public.ctg_pledge_record_prod(md5('1') || md5('1:pledge'),'" + networkHash + "')").status, "already_recorded",
  "Already recorded receipt must remain valid after the same network exhausts its hourly cap");
assert.equal(psql("select attempts from ctg_pledge.rate_windows where rate_hash='" + networkHash + "'"), "260",
  "New distinct attempts are limited to 250 successes; retries cost no rate attempts");
console.log("PASS 9: approved guarded 250/hour policy records 250, limits 10, and preserves duplicate idempotency");
const countBeforeWithdrawal = Number(psql("select public.ctg_pledge_count_prod()"));
const originalFavorites = psql("select count(*) from ctg_pledge.favorite_schools where receipt_hash='" + receipt + "'");
assert.ok(Number(originalFavorites) > 0, "Test pledge must still own favorite teams");
const withdrawal = queryJson(withdrawSql(receipt));
assert.deepEqual(withdrawal, { withdrawn: true, count: countBeforeWithdrawal - 1 });
assert.equal(psql("select count(*) from ctg_pledge.favorite_schools where receipt_hash='" + receipt + "'"), "0");
assert.deepEqual(queryJson(withdrawSql(receipt)), { withdrawn: false, count: countBeforeWithdrawal - 1 });
assert.equal(psql(receiptStatusSql(receipt)),"f","Withdrawn receipt must no longer count");
assert.equal(psql(receiptStatusSql(hash())),"f","Never infer counts for unknown receipt");
fails(withdrawSql("bad"), /Invalid pledge receipt/);
assert.equal(psql("select public.ctg_pledge_count_prod()"), String(countBeforeWithdrawal - 1));
console.log("PASS 10: withdrawal decrements count exactly once and cascades favorite-team deletion");

const concurrentReceipt=hash();
assert.equal(queryJson(recordSql(concurrentReceipt,hash())).status,"recorded");
const beforeRace=Number(psql("select public.ctg_pledge_count_prod()"));
const simultaneous=await concurrent(Array.from({length:16},()=>withdrawSql(concurrentReceipt)));
assert.equal(simultaneous.filter(x=>x.withdrawn===true).length,1);
assert.equal(simultaneous.filter(x=>x.withdrawn===false).length,15);
assert.equal(Number(psql("select public.ctg_pledge_count_prod()")),beforeRace-1);
console.log("PASS 11: 16 simultaneous withdrawals remain idempotent");
fails(receiptStatusSql("bad"), /Invalid pledge receipt/);
console.log("PASS 12: private receipt status checks are accurate, revocable, and service-role only");
console.log("PASS: isolated disposable PostgreSQL staging, no Supabase projects contacted");
