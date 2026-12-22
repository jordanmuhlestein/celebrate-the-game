import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const base = process.env.KYO_TEST_URL || "http://127.0.0.1:3100";
const slugs = Object.keys(JSON.parse(readFileSync(new URL("../lib/schoolFacts/campusLocations.json", import.meta.url), "utf8")));
const expectedOrder = ["school-colors-title", "school-names-title", "school-experiences-heading", "school-off-campus", "football", "basketball-men", "basketball-women", "school-rivalries-title"];
assert.equal(slugs.length, 361);
let checked=0;
for (let i=0;i<slugs.length;i+=8) {
  await Promise.all(slugs.slice(i,i+8).map(async slug=>{
    const response=await fetch(base+"/schools/"+encodeURIComponent(slug));
    assert.equal(response.status,200,slug);
    const html=await response.text();
    const nav=html.match(/<nav\b[^>]*aria-label="On this school page"[^>]*>([\s\S]*?)<\/nav>/);
    assert.ok(nav,slug+" missing navigation");
    const links=[...nav[1].matchAll(/href="#([^"]+)"/g)].map(match=>match[1]);
    const rendered=expectedOrder.filter(id=>html.includes('id="'+id+'"'));
    assert.deepEqual(links,rendered,slug+" mismatched anchors");
    let last=-1;
    for(const id of links) {
      const index=html.indexOf('id="'+id+'"');
      assert.ok(index>last,slug+" incorrect section order "+id);
      last=index;
    }
    assert.match(html,/aria-label="Approximate campus location:/,slug+" missing locator");
    assert.match(html,/Campus-area elevation/,slug+" missing elevation");
    checked++;
  }));
}
console.log("All "+checked+" school profile fixture routes: HTTP 200, complete grouped navigation, valid ordered targets and campus map.");
