/* eslint-disable @typescript-eslint/no-require-imports */
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");

test("anonymous pledge flow contains no names, emails or personal name endpoints",()=>{
  const ui=read("app/pledge/PledgeExperience.tsx");
  assert.doesNotMatch(ui,/privateName|savePrivateName|Want to share your name|displayName|type="email"|Save my name/);
  assert.match(ui,/No name, email, or account required/);
  assert.equal(fs.existsSync(path.join(__dirname,"../app/api/pledge/name/route.ts")),false);
  assert.equal(fs.existsSync(path.join(__dirname,"../lib/pledge/name-policy.mjs")),false);
  const sql=read("docs/pledge/PROPOSED-PRODUCTION-SCHEMA.sql");
  assert.match(sql,/BEGIN;\s*DO \$blocked\$/);
  assert.match(sql,/RAISE EXCEPTION[\s\S]*NOT been approved for execution/);
  assert.doesNotMatch(sql,/signer_names|set_name_prod|display_name/);
});

test("classic stadium scoreboard below pledge button and after signed confirmation",()=>{
  const ui=read("app/pledge/PledgeExperience.tsx");
  const component=read("app/pledge/PledgeScoreboard.tsx");
  const css=read("app/pledge/PledgeScoreboard.module.css");
  assert.match(ui,/I Take the Pledge/);
  assert.equal((ui.match(/<PledgeScoreboard /g)||[]).length,2);
  assert.ok(ui.indexOf("I Take the Pledge")<ui.indexOf("<PledgeScoreboard "));
  assert.ok(ui.lastIndexOf("<PledgeScoreboard ")<ui.indexOf("Favorite teams"));
  assert.match(component,/PLEDGES TAKEN/);
  assert.match(component,/CELEBRATE THE GAME/);
  assert.match(component,/role="img" aria-label=\{aria\}/);
  assert.match(component,/String\(count\)\.padStart\(6, "0"\)/);
  assert.match(component,/seg\.id|segment\.id/);
  assert.match(css,/#234448/);
  assert.match(css,/#a98036/);
  assert.match(css,/#efe2b4/);
  assert.match(css,/prefers-reduced-motion: reduce/);
  assert.match(css,/animation: none/);
  // A missing count shows clean illuminated dashes, never six ghost 8s.
  assert.match(component,/\.filter\(segment => digit !== "-" \|\| segment\.id === "g"\)/);
  assert.match(css,/max-width: 560px/);
  assert.match(css,/\.pulse \.on/);
  assert.doesNotMatch(css,/\.pulse \.digit/);
});

test("display uses only recorded aggregates, periodically refreshed, and never invents fixture numbers",()=>{
  const ui=read("app/pledge/PledgeExperience.tsx");
  const scoreboard=read("app/pledge/PledgeScoreboard.tsx");
  assert.match(ui,/if \(!developmentEnabled && !productionCountEnabled\) return;/);
  assert.match(ui,/developmentEnabled \? "\/api\/pledge" : "\/api\/pledge\/count"/);
  assert.match(ui,/window\.setInterval\(\(\) => void refresh\(\), 45_000\)/);
  assert.match(ui,/window\.clearInterval\(interval\)/);
  // A failed count fetch must not leave the previous total presented as live.
  assert.match(ui,/function clearUnavailableCount\(\)/);
  assert.match(ui,/countRef\.current = null;\s*setCount\(null\);/);
  assert.match(ui,/if \(!response\.ok\) \{ clearUnavailableCount\(\); return; \}/);
  assert.match(ui,/catch \{ clearUnavailableCount\(\); \}/);
  assert.match(ui,/updateCount\(result\.count, result\.status === "recorded"\)/);
  assert.match(ui,/setPulseNonce\(value => value \+ 1\)/);
  assert.match(scoreboard,/count === null|count !== null/);
  assert.match(scoreboard,/Pledge recording and the live count are not enabled/);
  assert.doesNotMatch(scoreboard,/1,247|1247|demoCount|Math\.random|crypto\.randomUUID/);
  assert.match(read("app/api/pledge/route.ts"),/ctg_pledge_count_dev/);
});

test("pledge invitations retain approved navigation, homepage and footer order",()=>{
  const nav=read("components/Navbar.tsx");
  const home=read("app/page.tsx");
  const footer=read("components/SiteFooter.tsx");
  assert.match(nav,/href: "\/pledge", label: "The Pledge"/);
  const items=[...nav.matchAll(/\{ href: "([^"]+)", label: "([^"]+)" \}/g)].map(x=>x[2]);
  assert.deepEqual(items,["Home","Schools","Know Your Opponent","Rivalries","Experiences","Conferences","The Pledge","Contribute","About"]);
  assert.match(home,/Read and take the pledge/);
  assert.match(home,/Always voluntary\. Every fan is welcome/);
  assert.match(footer,/Read the pledge/);
  assert.match(footer,/!pathname\.startsWith\("\/pledge"\)/);
});
