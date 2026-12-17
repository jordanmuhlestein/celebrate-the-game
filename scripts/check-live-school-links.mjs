// Read-only smoke test after deployment. Run with node scripts/check-live-school-links.mjs
import assert from "node:assert/strict";
const origin = "https://celebratethegame.org";
const profile = slug => "/schools/" + slug;
const conference = slug => "/conferences/" + slug;
async function page(path) {
  const res = await fetch(origin + path, { signal: AbortSignal.timeout(20000) });
  assert.equal(res.status, 200, path);
  const html = (await res.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  assert.doesNotMatch(html, /\u00e2\u20ac|\u00c3[\u0080-\u00bf]|\ufffd/, path);
  return html;
}
function link(html, target) {
  assert.ok(html.includes('href="' + target + '"'), "Missing link to " + target);
}
const redirect = await fetch(origin + profile("san-jose-state"),{redirect:"manual"});
assert.ok([301,308].includes(redirect.status));
assert.equal(new URL(redirect.headers.get("location"),origin).pathname,profile("san-jose-state-"));
assert.match(await page(profile("wake-forest")), /Winston-Salem/);
link(await page("/schools?sport=basketball"),profile("wichita-state"));
for(const [school,...leagues] of [
  ["utep","mountain-west"],["louisiana-tech","sun-belt"],
  ["northern-illinois","horizon-league","mountain-west"],["sacramento-state","big-west","mac"],
]){
  const html = await page(profile(school));
  for(const key of leagues){
    link(html,conference(key));
    link(await page(conference(key)),profile(school));
  }
}
for(const [id,slug] of [
  ["cincinnati-xavier-basketball","xavier-university"],
  ["ndsu-sdsu","south-dakota-state-university"],
  ["liberty-radford-basketball","radford-university"],
  ["delaware-delaware-state-basketball","delaware-state-university"],
  ["missouri-state-southern-illinois-basketball","southern-illinois-university-at-carbondale"],
  ["battle-for-the-hornets-nest","davidson-college"],
  ["east-carolina-uncw-basketball","university-of-north-carolina-wilmington"],
  ["sacstate-ucdavis","uc-davis"],
]){
  const story = "/rivalries/" + id;
  link(await page(story),profile(slug));
  link(await page(profile(slug)),story);
}
console.log("Live school, conference and rivalry checks passed.");
