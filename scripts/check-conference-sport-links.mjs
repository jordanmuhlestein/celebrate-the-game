import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const base = process.env.PROFILE_TEST_URL || "http://127.0.0.1:3100";
const known = new Set(Object.keys(JSON.parse(readFileSync(new URL("../lib/schoolFacts/campusLocations.json", import.meta.url), "utf8"))));
async function get(path) {
  const response = await fetch(base + path);
  assert.equal(response.status, 200, path);
  return response.text();
}
const directory = await get("/conferences");
const conferences = [...new Set([...directory.matchAll(/href="\/conferences\/([a-z0-9-]+)"/g)].map(m=>m[1]))].filter(s=>s!=="history");
assert.ok(conferences.length >= 30, "Expected current Division I conference directory");
const cards = [];
for (let i=0; i<conferences.length; i+=6) {
  await Promise.all(conferences.slice(i,i+6).map(async conference=>{
    const html=await get("/conferences/"+conference);
    for (const raw of html.matchAll(/<li\b[^>]*class="[^"]*_member(?:[ _][^"]*)?"[^>]*>([\s\S]*?)<\/li>/g)) {
      const card=raw[1];
      const href=card.match(/<h3\b[^>]*>\s*<a\b[^>]*href="\/schools\/([^"#?]+)"/);
      if (!href) { assert.ok(!card.includes('#football"'), conference+" external football target"); continue; }
      const slug=decodeURIComponent(href[1]);
      if (!known.has(slug)) continue;
      const link=card.match(/href="\/schools\/([^"]+)#football"/);
      if (link) assert.equal(decodeURIComponent(link[1]),slug,conference+" wrong school");
      cards.push({conference,slug,football:Boolean(link)});
    }
  }));
}
assert.ok(cards.length>=350, "Expected most Division I members");
const schoolSlugs=[...new Set(cards.map(c=>c.slug))];
const football=new Set();
for (let i=0; i<schoolSlugs.length; i+=8) {
  await Promise.all(schoolSlugs.slice(i,i+8).map(async slug=>{
    const html=await get("/schools/"+encodeURIComponent(slug));
    if (html.includes('id="football"')) football.add(slug);
  }));
}
for (const card of cards) assert.equal(card.football,football.has(card.slug),card.conference+" / "+card.slug+" mismatched football link");
for (const slug of ["baylor","brigham-young","army","navy","miami-(ohio)"]) assert.ok(cards.some(c=>c.slug===slug&&c.football),slug+" missing football");
for (const slug of ["gonzaga","wichita-state"]) assert.ok(cards.some(c=>c.slug===slug&&!c.football),slug+" unexpectedly linked football");
console.log(`${conferences.length} conferences, ${cards.length} member cards, ${schoolSlugs.length} school profiles, ${cards.filter(c=>c.football).length} Football links; all match actual rendered sections.`);

// When a browser is available, verify that compact full-card hit areas do not
// intercept sport links and that touch targets wrap without overflow.
if (process.argv[2]) {
  const { chromium } = await import("playwright-core");
  const browser=await chromium.launch({executablePath:process.argv[2],args:["--no-sandbox"]});
  try {
    for (const width of [320,390,1440]) {
      const page=await browser.newPage({viewport:{width,height:844}});
      for (const [conference, slug] of [["big-12","baylor"],["aac","navy"],["mac","miami-(ohio)"],["big-east","uconn"]]) {
        const response=await page.goto(base+"/conferences/"+conference);
        assert.equal(response.status(),200,conference);
        const link=page.locator(`a[href="/schools/${slug}#football"]`);
        await link.waitFor();
        assert.ok(await link.evaluate(el=>el.getBoundingClientRect().height>=44),conference+" touch target");
        assert.ok(await page.locator("main").evaluate(el=>el.scrollWidth<=el.clientWidth+1),conference+" overflow");
        await link.click();
        await page.waitForURL(url=>url.hash==="#football");
        await page.locator("#football").waitFor();
        assert.equal(decodeURIComponent(new URL(page.url()).pathname),"/schools/"+slug);
      }
      await page.close();
    }
  } finally { await browser.close(); }
  console.log("Twelve desktop/mobile conference-to-football clicks passed.");
}
