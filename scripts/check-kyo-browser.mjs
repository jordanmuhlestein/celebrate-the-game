import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const base = process.env.KYO_TEST_URL || "http://127.0.0.1:3100";
const schools = ["brigham-young","delaware-state-university","kansas","ohio-state","south-carolina"];
const browser = await chromium.launch({executablePath:process.argv[2] || "/usr/bin/chromium", args:["--no-sandbox"]});
try {
  const page = await browser.newPage({viewport:{width:390,height:844}});
  // Discoverability: verify actual primary navigation and the pilot-only
  // school-profile link, with mobile menu and desktop navigation.
  for (const width of [320,390,768,1101,1241,1280,1440]) {
    await page.setViewportSize({width,height:844});
    await page.goto(base+"/");
    const primary=page.getByRole("navigation",{name:"Primary navigation"});
    const menu=primary.getByRole("button",{name:"Menu",exact:true});
    if (await menu.isVisible()) await menu.click();
    await primary.getByRole("link",{name:"Know Your Opponent",exact:true}).click();
    await page.waitForURL("**/know-your-opponent");
    await page.getByRole("heading",{name:"Know Your Opponent",exact:true}).waitFor();
    const hubHeading=page.getByRole("heading",{name:"Know Your Opponent",exact:true});
    const header=hubHeading.locator("xpath=..");
    const headerInsets=await header.evaluate(el=>{
      const bounds=el.getBoundingClientRect();
      const title=el.querySelector("h1").getBoundingClientRect();
      const kicker=el.querySelector("p").getBoundingClientRect();
      const description=el.querySelector("p:last-child").getBoundingClientRect();
      return {left:title.left-bounds.left,top:kicker.top-bounds.top,bottom:bounds.bottom-description.bottom,right:bounds.right-title.right};
    });
    assert.ok(Object.values(headerInsets).every(n=>n>=19),"hub hero padding at "+width);
    const cards=page.getByRole("region",{name:"Explore opponent guides"}).getByRole("link");
    assert.equal(await cards.count(),6);
    for (const [slug,conference] of [["brigham-young","Big 12"],["delaware-state-university","MEAC"],["kansas","Big 12"],["ohio-state","Big Ten"],["south-carolina","SEC"]]) {
      const card=cards.and(page.locator('a[href="/know-your-opponent/'+slug+'"]'));
      assert.equal(await card.getByText(conference,{exact:true}).count(),1,slug+" conference");
      assert.ok(await card.evaluate(el=>el.scrollWidth<=el.clientWidth+1),slug+" card overflow "+width);
    }

    const arizonaCard=cards.and(page.locator('a[href="/know-your-opponent/arizona?sport=swim"]'));
    assert.equal(await arizonaCard.getByText("Big 12",{exact:true}).count(),1);
    assert.equal(await arizonaCard.getByText("Swimming & diving",{exact:true}).count(),1);
    assert.ok(await primary.evaluate(el=>el.scrollWidth<=el.clientWidth+1),"primary navigation overflow "+width);
    await page.goto(base+"/schools/brigham-young");
    await page.getByRole("navigation",{name:"Know Your Opponent",exact:true}).getByRole("link").click();
    await page.waitForURL("**/know-your-opponent/brigham-young");
    await page.goto(base+"/schools/baylor");
    assert.equal(await page.getByRole("navigation",{name:"Know Your Opponent",exact:true}).count(),0,"non-pilot school must not advertise a guide");
  }
  const savedListPage=await browser.newPage({viewport:{width:1241,height:844}});
  await savedListPage.addInitScript(()=>localStorage.setItem("ctg-bucket-list-v1",JSON.stringify([{href:"/experiences/cougar-walk",title:"Cougar Walk",category:"Experiences"}])));
  await savedListPage.goto(base+"/");
  const savedListNav=savedListPage.getByRole("navigation",{name:"Primary navigation"});
  await savedListNav.getByRole("link",{name:"My Bucket List"}).waitFor();
  assert.ok(await savedListNav.evaluate(el=>el.scrollWidth<=el.clientWidth+1),"navigation with saved list");
  await savedListPage.close();
  console.log("KYO: seven responsive primary-navigation and profile discovery journeys plus saved Bucket List navigation passed.");
  await page.setViewportSize({width:390,height:844});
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
  // Verify the actual guide controls without sharing externally or opening a print dialog.
  await page.evaluate(()=>{
    const captured={share:null,copy:null,print:0};
    Object.defineProperty(window,"__kyoControlTest",{value:captured});
    Object.defineProperty(navigator,"share",{configurable:true,value:async data=>{captured.share=data;}});
    Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async url=>{captured.copy=url;}}});
    window.print=()=>{captured.print++;};
  });
  await page.getByRole("button",{name:"Share guide"}).click();
  await page.getByRole("button",{name:"Print one-page guide"}).click();
  const controls=await page.evaluate(()=>window.__kyoControlTest);
  assert.equal(controls.share.url,page.url());
  assert.equal(controls.print,1);
  await page.getByRole("button",{name:"Copy guide link"}).click();
  await page.getByRole("status").filter({hasText:"Guide link copied."}).waitFor();
  assert.equal(await page.evaluate(()=>window.__kyoControlTest.copy),page.url());
  // A browser without native share still copies the exact sport/audience URL.
  await page.goto(base+"/know-your-opponent/kansas?sport=women&view=family&unused=1");
  const canonical=base+"/know-your-opponent/kansas?sport=women&view=family";
  await page.evaluate(()=>{
    const captured={copy:null};
    Object.defineProperty(window,"__kyoControlTest",{value:captured});
    Object.defineProperty(navigator,"share",{configurable:true,value:undefined});
    Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async url=>{captured.copy=url;}}});
  });
  await page.getByRole("button",{name:"Share guide"}).click();
  await page.getByRole("status").filter({hasText:"Guide link copied."}).waitFor();
  assert.equal(await page.evaluate(()=>window.__kyoControlTest.copy),canonical);
  await page.evaluate(()=>{
    Object.defineProperty(navigator,"share",{configurable:true,value:async()=>{throw new DOMException("Declined","AbortError");}});
    window.__kyoControlTest.copy=null;
  });
  await page.getByRole("button",{name:"Share guide"}).click();
  assert.equal(await page.evaluate(()=>window.__kyoControlTest.copy),null);
  await page.evaluate(()=>{
    Object.defineProperty(navigator,"share",{configurable:true,value:async()=>{throw new Error("Unavailable");}});
    Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async()=>{throw new Error("Denied");}}});
  });
  await page.getByRole("button",{name:"Share guide"}).click();
  await page.getByRole("status").filter({hasText:"Select and copy the guide link below."}).waitFor();
  assert.equal(await page.getByLabel("Guide link",{exact:true}).inputValue(),canonical);
  await page.getByLabel("Guide link",{exact:true}).focus();
  assert.equal(await page.getByLabel("Guide link",{exact:true}).evaluate(el=>el.selectionEnd-el.selectionStart),canonical.length);
  console.log("KYO sharing: native, clipboard, no-native-share, cancellation and denied clipboard/manual selection passed.");
  for (const width of [320,390,1440]) {
    await page.setViewportSize({width,height:844});
    await page.goto(base+"/know-your-opponent");
    await page.getByLabel("Who are you playing?").selectOption("arizona");
    assert.equal(await page.getByLabel("Sport",{exact:true}).inputValue(),"swim");
    assert.deepEqual(await page.getByLabel("Sport",{exact:true}).locator("option").evaluateAll(options=>options.map(o=>o.value)),["all","swim"]);
    await page.getByRole("button",{name:"Discover your opponent"}).click();
    await page.waitForURL("**/know-your-opponent/arizona?sport=swim");
    await page.getByRole("heading",{name:"Two titles, one unforgettable spring"}).waitFor();
    assert.equal(await page.getByRole("img",{name:/Approximate campus location/}).count(),1);
    assert.ok(await page.locator("main").evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    const facts={};
    for (const label of ["Enrollment","Campus-area elevation","University motto"]) {
      facts[label]=(await page.getByText(label,{exact:true}).locator("xpath=following-sibling::dd").innerText()).replace(/\s+/g," ").trim();
    }
    assert.match(facts.Enrollment,/67,714.*Global Campus/);
    assert.equal(facts["University motto"],"Sursum Upwards");
    assert.match(facts["Campus-area elevation"],/2,440/);
    await page.getByRole("link",{name:"Family view"}).click();
    await page.getByRole("heading",{name:"Something to talk about"}).waitFor();
    assert.match(page.url(),/sport=swim&view=family/);
    await page.getByRole("link",{name:"Athlete view"}).click();
    await page.waitForURL("**/know-your-opponent/arizona?sport=swim");
    if(width!==320) await page.screenshot({path:"/tmp/kyo-arizona-"+width+".png",fullPage:true});
    await page.getByRole("link",{name:"Explore the full Arizona profile"}).click();
    await page.waitForURL("**/schools/arizona");
    for (const label of ["Enrollment","Campus-area elevation","Motto"]) {
      const actual=(await page.getByRole("complementary",{name:"School Snapshot"}).getByText(label,{exact:true}).locator("xpath=following-sibling::dd").innerText()).replace(/\s+/g," ").trim();
      assert.equal(actual,facts[label==="Motto"?"University motto":label]);
    }
    assert.ok(await page.locator("main").evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    await page.getByRole("navigation",{name:"Know Your Opponent",exact:true}).getByRole("link").click();
    await page.getByRole("link",{name:"Swimming & diving",exact:true}).click();
    await page.getByRole("heading",{name:"Two titles, one unforgettable spring"}).waitFor();
  }
  for(const view of ["athlete","family"]) {
    await page.goto(base+"/know-your-opponent/arizona?sport=swim"+(view==="family"?"&view=family":""));
    const pdf=await page.pdf({preferCSSPageSize:true,printBackground:true,path:"/tmp/kyo-arizona-swim-"+view+".pdf"});
    assert.equal((pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)||[]).length,1,view+" Arizona print page count");
  }
  await page.goto(base+"/know-your-opponent/delaware-state-university?sport=swim");
  assert.equal(await page.getByRole("navigation",{name:"Choose sport"}).getByRole("link",{name:"Swimming & diving"}).count(),0);
  console.log("Arizona: 3 responsive swimming guide/profile journeys, shared facts, picker, reading views and both one-page print variants passed.");
  for (const [slug,title,venue] of [["brigham-young","A legacy that leaps from the platform","Richards Building Pool"],["kansas","The Jayhawk who taught generations","Robinson Natatorium"]]) {
    for (const width of [320,390,1440]) {
      await page.setViewportSize({width,height:844});
      await page.goto(base+"/know-your-opponent");
      await page.getByLabel("Who are you playing?").selectOption(slug);
      await page.getByLabel("Sport",{exact:true}).selectOption("swim");
      await page.getByRole("button",{name:"Discover your opponent"}).click();
      await page.waitForURL("**/know-your-opponent/"+slug+"?sport=swim");
      await page.getByRole("heading",{name:title}).waitFor();
      assert.ok(await page.getByText("Venue: "+venue,{exact:false}).isVisible());
      assert.ok(await page.locator("main").evaluate(el=>el.scrollWidth<=el.clientWidth+1));
      assert.equal(await page.getByRole("img",{name:/Approximate campus location/}).count(),1);
      assert.equal(await page.getByRole("navigation",{name:"Choose sport"}).getByRole("link",{name:"Football",exact:true}).count(),1);
      const stories=page.locator("[data-kyo-story] > p:first-of-type");
      assert.equal(await stories.count(),3);
      assert.ok((await stories.allTextContents()).join(" ").trim().split(/\s+/).length<=155);
      await page.getByRole("link",{name:"Family view"}).click();
      await page.getByRole("heading",{name:"Something to talk about"}).waitFor();
      assert.match(page.url(),/sport=swim&view=family/);
    }
    for(const view of ["athlete","family"]) {
      await page.goto(base+"/know-your-opponent/"+slug+"?sport=swim"+(view==="family"?"&view=family":""));
      const pdf=await page.pdf({preferCSSPageSize:true,printBackground:true,path:"/tmp/kyo-"+slug+"-swim-"+view+".pdf"});
      assert.equal((pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)||[]).length,1,slug+" "+view+" swim print page count");
    }
  }
  console.log("BYU and Kansas: six responsive swimming guides, existing sport links, sport picker, family views and four one-page print variants passed.");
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
  // New canonical stories may add links; every discovered URL was checked above.\n  assert.ok(checkedDeepLinks.size>=21,"canonical story link coverage must not regress");
  assert.equal((await page.goto(base+"/know-your-opponent/not-a-school")).status(),404);
  for (const slug of ["brigham-young","ohio-state","kansas"]) {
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
      const expected="/know-your-opponent/"+slug+(sport==="all"?"?view=family":"?sport="+sport+"&view=family");
      assert.equal(await page.locator("[data-kyo-print-link] a").getAttribute("href"),expected);
      assert.equal(await page.locator("[data-kyo-print-link] a").textContent(),"celebratethegame.org"+expected);
      const pdf=await page.pdf({preferCSSPageSize:true,printBackground:true,path:"/tmp/kyo-"+slug+"-"+sport+".pdf"});
      // PDFs expose page dictionaries even when stream content is compressed.
      assert.equal((pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)||[]).length,1,slug+" "+sport+" print page count");
    }
  }
  for (const [slug,sport] of schools.flatMap(slug=>["all","football","men","women"].map(sport=>[slug,sport]))) {
    await page.goto(base+"/know-your-opponent/"+slug+"?sport="+sport);
    assert.equal(await page.getByRole("heading",{name:"Something to talk about"}).count(),0);
    const expected="/know-your-opponent/"+slug+(sport==="all"?"":"?sport="+sport);
    assert.equal(await page.locator("[data-kyo-print-link] a").getAttribute("href"),expected);
    assert.equal(await page.locator("[data-kyo-print-link] a").textContent(),"celebratethegame.org"+expected);
    const pdf=await page.pdf({preferCSSPageSize:true,printBackground:true,path:"/tmp/kyo-"+slug+"-"+sport+"-athlete.pdf"});
    assert.equal((pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)||[]).length,1,slug+" "+sport+" athlete print page count");
  }
  console.log(`KYO: picker, sport and audience switches; 60 guide views at 3 widths; 15 profile links; ${checkedDeepLinks.size} canonical deep links; 20 concise content variants; five shared school-fact snapshots; state maps; invalid route; 20 family and 20 athlete one-page PDFs; share and print controls passed.`);
} finally {await browser.close();}
