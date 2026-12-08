/* eslint-disable @typescript-eslint/no-require-imports */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const read = filename => fs.readFileSync(path.resolve(__dirname, "..", filename), "utf8");

test("optional private name is normalized, bounded and never obligatory", async () => {
  const { normalizePledgeDisplayName: norm } = await import(
    pathToFileURL(path.resolve(__dirname,"../lib/pledge/name-policy.mjs")).href
  );
  assert.equal(norm(""), "");
  assert.equal(norm("  José   O'Connor "), "José O'Connor");
  assert.equal(norm("王 小明"), "王 小明");
  assert.equal(norm("A".repeat(80)), "A".repeat(80));
  for (const invalid of [null, 45, false, [], "A".repeat(81), "<script>", "test@example.com",
    "http://example.org", "www.example.org", "Hello\nWorld", "\u202eAttack"]) {
    assert.equal(norm(invalid), null, "Invalid name unexpectedly accepted: " + JSON.stringify(invalid));
  }
});

test("only development route can save or clear name using a verified pledge receipt", () => {
  const route = read("app/api/pledge/name/route.ts");
  assert.match(route, /developmentPledgeEnabled\(\)/);
  assert.match(route, /sameOrigin\(request\)/);
  assert.match(route, /RECEIPT_COOKIE/);
  assert.match(route, /hashReceipt\(receipt\)/);
  assert.match(route, /ctg_pledge_set_name_dev/);
  assert.match(route, /normalizePledgeDisplayName/);
  assert.doesNotMatch(route, /ctg_pledge_set_name_prod|NEXT_PUBLIC_/);
  assert.match(route, /hasName: data\.has_name === true/);
  const ui=read("app/pledge/PledgeExperience.tsx");
  assert.match(ui,/Want to share your name\?/);
  assert.match(ui,/after a successful pledge|setConfirmed\(true\)/);
  assert.match(ui,/Save my name privately/);
  assert.match(ui,/Remove a saved name/);
  assert.match(ui,/Your name will not appear publicly/);
  assert.match(ui,/\/api\/pledge\/name/);
  assert.match(ui,/if \(!developmentEnabled \|\| nameSaving\) return;/);
});

test("production name proposal remains private and deliberately impossible to run", () => {
  const sql=read("docs/pledge/PROPOSED-PRODUCTION-SCHEMA.sql");
  assert.match(sql, /DO \$blocked\$/);
  assert.match(sql, /RAISE EXCEPTION[\s\S]*NOT been approved for execution/);
  assert.equal((sql.match(/^COMMIT;$/gm) || []).length,1);
  assert.match(sql, /CREATE TABLE ctg_pledge\.signer_names/);
  assert.match(sql, /ALTER TABLE ctg_pledge\.signer_names ENABLE ROW LEVEL SECURITY/);
  assert.match(sql, /CREATE FUNCTION public\.ctg_pledge_set_name_prod/);
  assert.match(sql, /REVOKE ALL ON FUNCTION public\.ctg_pledge_set_name_prod/);
  assert.match(sql, /GRANT EXECUTE ON FUNCTION public\.ctg_pledge_set_name_prod/);
  assert.doesNotMatch(sql, /GRANT SELECT ON ctg_pledge\.signer_names TO (anon|authenticated)/);
  assert.match(sql, /DELETE FROM ctg_pledge\.signer_names/);
  const active=read("app/api/pledge/route.ts")+read("app/api/pledge/teams/route.ts");
  assert.doesNotMatch(active,/ctg_pledge_set_name_prod|productionPledgeDb/);
});

test("pledge invitations appear in the main menu, homepage and every non-pledge footer", () => {
  const nav=read("components/Navbar.tsx");
  const home=read("app/page.tsx");
  const footer=read("components/SiteFooter.tsx");
  assert.match(nav, /href: "\/pledge", label: "The Pledge"/);
  const navItems = [...nav.matchAll(/\{ href: "([^"]+)", label: "([^"]+)" \}/g)].map(match => match[2]);
  assert.deepEqual(navItems, [
    "Home", "Schools", "Rivalries", "Experiences", "Conferences",
    "The Pledge", "Contribute", "About",
  ]);
  assert.match(home, /href="\/pledge"/);
  assert.match(home, /Read and take the pledge/);
  assert.match(home, /Always voluntary\. Every fan is welcome/);
  assert.match(footer, /!pathname\.startsWith\("\/pledge"\)/);
  assert.match(footer, /href="\/pledge"/);
  assert.match(footer, /Read the pledge/);
  assert.doesNotMatch(home, /must pledge before|unlock.*pledge/i);
});
