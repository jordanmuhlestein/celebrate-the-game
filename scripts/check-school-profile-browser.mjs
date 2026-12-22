import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const base = process.env.PROFILE_TEST_URL || "http://127.0.0.1:3100";
const browser = await chromium.launch({executablePath:process.argv[2] || "/usr/bin/chromium", args:["--no-sandbox"]});
try {
  const page=await browser.newPage({viewport:{width:390,height:844}});
  // Test both school templates with and without football, name histories,
  // campus coverage and rivalries; no quick link may point to a missing section.
  const profileSamples=["baylor","brigham-young","ohio-state","kansas","south-carolina","delaware-state-university","gonzaga","university-of-montana","university-of-california-irvine","saint-louis-university","harvard-university","wagner-college"];
  for (const width of [320,390,1440]) {
    await page.setViewportSize({width,height:844});
    for (const slug of profileSamples) {
      assert.equal((await page.goto(base+"/schools/"+slug)).status(),200,slug);
      const nav=page.getByRole("navigation",{name:"On this school page"});
      await nav.waitFor();
      const result=await nav.evaluate(el=>{
        const links=[...el.querySelectorAll("a")];
        const ids=links.map(a=>a.hash.slice(1));
        const targets=ids.map(id=>document.getElementById(id));
        const order=["school-colors-title","school-names-title","school-experiences-heading","school-off-campus","football","basketball-men","basketball-women","school-rivalries-title"];
        return {ids,missing:ids.filter((id,i)=>!targets[i]),order:ids.map(id=>order.indexOf(id)),
          domOrder:targets.every((target,i)=>i===0||!target||!targets[i-1]||Boolean(targets[i-1].compareDocumentPosition(target)&Node.DOCUMENT_POSITION_FOLLOWING)),
          groupNames:[...el.querySelectorAll("ul")].map(ul=>ul.getAttribute("aria-label")),
          touch:links.every(a=>a.getBoundingClientRect().height>=44),overflow:el.scrollWidth>el.clientWidth+1,
          rendered:order.filter(id=>document.getElementById(id))};
      });
      assert.deepEqual(result.missing,[],slug+" broken anchors");
      assert.deepEqual(result.ids,result.rendered,slug+" coverage of rendered sections");
      assert.deepEqual(result.order,[...result.order].sort((a,b)=>a-b),slug+" group order");
      assert.equal(result.groupNames[0],"School & culture");
      if(result.groupNames.length>1)assert.equal(result.groupNames[1],"Sports & rivalries");
      assert.ok(result.domOrder&&result.touch&&!result.overflow,slug+" navigation layout "+width);
      assert.ok(await page.locator("main").evaluate(el=>el.scrollWidth<=el.clientWidth+1),slug+" main overflow "+width);
      assert.equal(await page.getByRole("img",{name:/Approximate campus location/}).count(),1,slug+" map");
      await page.getByText("Campus-area elevation",{exact:true}).waitFor();
      assert.equal(await page.getByRole("navigation",{name:"Know Your Opponent",exact:true}).count(),0);
      // Click and verify each hash without a full-page navigation.
      for (const id of result.ids) {
        await nav.locator('a[href="#'+id+'"]').click();
        assert.equal(new URL(page.url()).hash,"#"+id,slug+" "+id);
        assert.ok(await page.locator('[id="'+id+'"]').evaluate(el=>el.getBoundingClientRect().top>=0),slug+" hidden anchor "+id);
      }
      if (slug==="baylor" && width!==320) {
        await page.evaluate(()=>window.scrollTo(0,0));
        await page.screenshot({path:"/tmp/profile-nav-baylor-"+width+".png",fullPage:true});
      }
    }
  }
  console.log("Profile navigation: 36 desktop/mobile renders, exact anchor coverage, order, touch targets, clicks, state maps and no horizontal overflow.");
  if(process.env.PROFILE_TEST_URL?.includes("127.0.0.1")) assert.equal((await page.goto(base+"/know-your-opponent")).status(),404,"KYO is not released");
} finally { await browser.close(); }
