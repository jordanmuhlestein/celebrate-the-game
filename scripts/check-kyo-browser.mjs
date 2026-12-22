import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const base = process.env.KYO_TEST_URL || "http://127.0.0.1:3100";
const schools = ["brigham-young","delaware-state-university","kansas","ohio-state","south-carolina"];
const browser = await chromium.launch({executablePath:process.argv[2] || "/usr/bin/chromium", args:["--no-sandbox"]});
try {
  const page = await browser.newPage({viewport:{width:390,height:844}});
  await page.goto(base+"/know-your-opponent");
  await page.getByLabel("Who are you playing?").selectOption("kansas");
  await page.getByLabel("Sport", {exact:true}).selectOption("men");
  await page.getByRole("button",{name:"Discover your opponent"}).click();
  await page.waitForURL("**/know-your-opponent/kansas?sport=men");
  await page.getByRole("heading",{name:"Hear the whole room say Rock Chalk"}).waitFor();
  await page.getByRole("link",{name:"Women’s basketball",exact:true}).click();
  await page.getByRole("heading",{name:"Lynette Woodard’s Allen Fieldhouse"}).waitFor();
  await page.getByRole("link",{name:"Family view"}).click();
  await page.getByRole("heading",{name:"Something to talk about"}).waitFor();
  await page.getByRole("link",{name:"Athlete view"}).click();
  await page.waitForURL("**/know-your-opponent/kansas?sport=women");
  assert.equal(await page.getByRole("heading",{name:"Something to talk about"}).count(),0);
  const checkedDeepLinks = new Set();
  for (const width of [320,390,1440]) {
    await page.setViewportSize({width,height:844});
    for (const slug of schools) {
      const expectedFacts={};
      for (const sport of ["all","football","men","women"]) {
        const res=await page.goto(base+"/know-your-opponent/"+slug+"?sport="+sport);
        assert.equal(res.status(),200,slug+" "+sport);
        assert.equal(await page.locator("main h1").count(),1);
        assert.ok(await page.locator("main").evaluate(el=>el.scrollWidth<=el.clientWidth+1),slug+" "+sport+" overflow at "+width);
        if (sport!=="all") assert.equal(await page.getByText("A dedicated story for this sport is still in preparation.").count(),0,slug+" "+sport);
        // A short introduction, not a second library of full-length articles.
        const stories=page.locator("[data-kyo-story] > p:first-of-type");
        assert.equal(await stories.count(), sport==="all"?2:3,slug+" "+sport);
        const wordCount=(await stories.allTextContents()).join(" ").trim().split(/\s+/).length;
        assert.ok(wordCount<=155,slug+" "+sport+" exceeds editorial word budget ("+wordCount+")");
        assert.equal(await page.getByRole("img",{name:/Approximate campus location/}).count(),1);
        for(const label of ["Enrollment","Campus-area elevation","University motto"]) {
          const term=page.getByText(label,{exact:true});
          assert.equal(await term.count(),1);
          expectedFacts[label]=(await term.locator("xpath=following-sibling::dd").innerText()).replace(/\s+/g," ").trim();
        }
        const links=await page.locator("[data-kyo-read-more]").evaluateAll(nodes=>nodes.map(a=>a.getAttribute("href")));
        for(const href of links){
          assert.ok(href.startsWith("/schools/") || href.startsWith("/experiences/"),href);
          if(!checkedDeepLinks.has(href)){
            assert.equal((await page.request.get(base+href)).status(),200,slug+" canonical story "+href);
            checkedDeepLinks.add(href);
          }
        }
        await page.getByRole("link",{name:/Explore the full .* profile/}).waitFor();
      }
      const profile=await page.goto(base+"/schools/"+slug);
      assert.equal(profile.status(),200,slug+" profile");
      await page.getByRole("navigation",{name:"Know Your Opponent",exact:true}).getByRole("link").waitFor();
      await page.getByText("Campus-area elevation",{exact:true}).waitFor();
      for(const label of ["Enrollment","Campus-area elevation","Motto"]) {
        const actual=(await page.getByRole("complementary",{name:"School Snapshot"}).getByText(label,{exact:true}).locator("xpath=following-sibling::dd").innerText()).replace(/\s+/g," ").trim();
        assert.equal(actual,expectedFacts[label==="Motto"?"University motto":label],slug+" "+label+" shared data");
      }
    }
  }
  assert.equal(checkedDeepLinks.size,20,"canonical story links");
  assert.equal((await page.goto(base+"/know-your-opponent/not-a-school")).status(),404);
  for (const slug of ["brigham-young","ohio-state"]) {
    await page.goto(base+"/know-your-opponent/"+slug);
    await page.getByRole("link",{name:"Explore the full mascot story"}).click();
    await page.locator("details#names-story[open]").waitFor();
  }
  await page.goto(base+"/know-your-opponent/kansas?sport=men&view=family");
  await page.screenshot({path:"/tmp/kyo-desktop.png",fullPage:true});
  await page.setViewportSize({width:390,height:844});
  await page.screenshot({path:"/tmp/kyo-mobile.png",fullPage:true});
  for (const slug of schools) {
    for (const sport of ["all","football","men","women"]) {
      await page.goto(base+"/know-your-opponent/"+slug+"?sport="+sport+"&view=family");
      const pdf=await page.pdf({preferCSSPageSize:true,printBackground:true,path:"/tmp/kyo-"+slug+"-"+sport+".pdf"});
      // PDFs expose page dictionaries even when stream content is compressed.
      assert.equal((pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)||[]).length,1,slug+" "+sport+" print page count");
    }
  }
  for (const [slug,sport] of [["brigham-young","men"],["brigham-young","women"],["delaware-state-university","women"]]) {
    await page.goto(base+"/know-your-opponent/"+slug+"?sport="+sport);
    assert.equal(await page.getByRole("heading",{name:"Something to talk about"}).count(),0);
    const pdf=await page.pdf({preferCSSPageSize:true,printBackground:true,path:"/tmp/kyo-"+slug+"-"+sport+"-athlete.pdf"});
    assert.equal((pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)||[]).length,1,slug+" "+sport+" athlete print page count");
  }
  console.log("KYO: picker, sport and audience switches; 60 guide views at 3 widths; 15 profile links; 20 canonical deep links; 20 concise content variants; five shared school-fact snapshots; state maps; invalid route; 20 family and 3 athlete one-page PDFs passed.");
} finally {await browser.close();}
