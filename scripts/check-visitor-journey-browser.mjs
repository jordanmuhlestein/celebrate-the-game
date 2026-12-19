import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const base = "http://127.0.0.1:3000";
const executablePath = process.argv[2];
assert.ok(executablePath, "Pass the path to Chrome or Chromium.");

async function activateWithKeyboard(page, control, destination) {
  await control.waitFor({ state: "visible" });
  const focused = control.and(page.locator(":focus-visible"));

  // Reach the control through the page's real tab order.
  for (let tabs = 0; tabs < 150; tabs++) {
    if (await focused.count()) {
      await Promise.all([page.waitForURL(base + destination), page.keyboard.press("Enter")]);
      return;
    }
    await page.keyboard.press("Tab");
  }
  assert.fail(`Could not reach ${destination} with Tab and visible focus`);
}

const browser = await chromium.launch({ executablePath });
try {
  // Exercise mouse and touch selection independently of the keyboard journey.
  for (const width of [1440, 390]) {
    const touch = width === 390;
    const page = await browser.newPage({ viewport: { width, height: 844 }, hasTouch: touch, isMobile: touch });
    page.setDefaultTimeout(15_000);
    await page.goto(base);
    const search = page.getByRole("combobox", { name: "Search for a school" });
    const result = page.getByRole("option", { name: /Fresno State/ });
    await search.fill("Fres");
    await result.waitFor({ state: "visible" });
    assert.equal(await result.getAttribute("href"), "/schools/fresno-state");
    if (touch) {
      // Reproduce Safari's keyboard-dismissal sequence: blur occurs before link activation.
      await search.evaluate((input) => input.blur());
      await result.waitFor({ state: "visible" });
      await Promise.all([page.waitForURL(base + "/schools/fresno-state"), result.tap()]);
    } else {
      await Promise.all([page.waitForURL(base + "/schools/fresno-state"), result.click()]);
    }
    await page.getByRole("heading", { name: /Fresno State/, level: 1 }).waitFor();
    await page.goto(base);
    await search.fill("Fres");
    await result.waitFor({ state: "visible" });
    await search.press("Escape");
    assert.equal(await search.getAttribute("aria-expanded"), "false");
    await search.fill("Fresno");
    await result.waitFor({ state: "visible" });
    const outside = page.getByRole("heading", { name: "First, find your school." });
    if (touch) await outside.tap(); else await outside.click();
    assert.equal(await search.getAttribute("aria-expanded"), "false");
    await search.fill("Fres");
    await result.waitFor({ state: "visible" });
    await search.press("Tab");
    assert.equal(await search.getAttribute("aria-expanded"), "false");
    console.log("Homepage Fresno State " + (touch ? "touch after input blur" : "mouse") + " navigation and dismissal passed at " + width + "px.");
    await page.close();
  }

  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.setDefaultTimeout(15_000);

    await page.goto(base);
    await page.keyboard.press("Tab");
    assert.equal(await page.getByRole("link", { name: "Skip to main content" }).and(page.locator(":focus")).count(), 1);
    await page.keyboard.press("Enter");
    assert.equal(await page.locator("#main-content:focus").count(), 1);
    const search = page.getByRole("combobox", { name: "Search for a school" });
    const focusedSearch = search.and(page.locator(":focus-visible"));
    for (let tabs = 0; tabs < 25 && !(await focusedSearch.count()); tabs++) {
      await page.keyboard.press("Tab");
    }
    assert.equal(await focusedSearch.count(), 1, "The school search must be reachable by Tab");
    await page.keyboard.type("BYU", { delay: 100 });
    await page.getByRole("option", { name: /Brigham Young University/ }).waitFor();
    await page.keyboard.press("ArrowDown");
    assert.equal(await search.getAttribute("aria-activedescendant"), "home-school-match-0");
    assert.equal(await page.getByRole("option", { selected: true }).count(), 1);
    await Promise.all([page.waitForURL(base + "/schools/brigham-young"), page.keyboard.press("Enter")]);
    await page.getByRole("heading", { name: "Brigham Young University", level: 1 }).waitFor();

    const cougarWalk = page.getByRole("link", { name: /Cougar Walk.*Explore the experience/i });
    await activateWithKeyboard(page, cougarWalk, "/experiences/cougar-walk");
    await page.getByRole("heading", { name: /Cougar Walk/, level: 1 }).waitFor();
    const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
    await breadcrumb.getByRole("link", { name: /Brigham Young University/ }).waitFor();
    await breadcrumb.getByRole("link", { name: "On Campus" }).waitFor();

    const holyWar = page.getByRole("link", { name: /Explore The Holy War/i });
    await activateWithKeyboard(page, holyWar, "/rivalries/holy-war");
    await page.getByRole("heading", { name: "The Holy War", level: 1 }).waitFor();
    const utah = page.locator('a[href="/schools/utah"]').first();
    await activateWithKeyboard(page, utah, "/schools/utah");
    await page.getByRole("heading", { name: "University of Utah", level: 1 }).waitFor();

    const stadium = await page.goto(base + "/experiences/lavell-edwards-stadium");
    assert.equal(stadium?.status(), 200);
    await page.getByRole("heading", { name: "LaVell Edwards Stadium", level: 1 }).waitFor();
    const gallery = page.getByRole("region", { name: "LaVell Edwards Stadium photo gallery" });
    await gallery.getByText("1 / 6", { exact: true }).waitFor();
    assert.equal(await gallery.getByRole("button", { name: /^View photo / }).count(), 6);
    assert.equal(await page.getByRole("heading", { name: "A setting unlike any other" }).count(), 1);
    assert.equal(await page.getByRole("heading", { name: "When the lights go down" }).count(), 1);
    for (let index = 1; index <= 6; index++) {
      await gallery.getByRole("button", { name: new RegExp(`^View photo ${index}:`) }).click();
      await gallery.getByText(`${index} / 6`, { exact: true }).waitFor();
      const mainPhoto = gallery.locator("img").first();
      await mainPhoto.scrollIntoViewIfNeeded();
      await mainPhoto.evaluate((img) => img.decode());
      assert.ok(await mainPhoto.evaluate((img) => img.naturalWidth > 0));
      assert.ok(await mainPhoto.getAttribute("alt"));
    }
    await gallery.getByRole("button", { name: "Open photograph full screen" }).click();
    await page.getByRole("dialog").waitFor();
    await page.keyboard.press("ArrowRight");
    await page.getByRole("dialog").getByText("1 of 6", { exact: true }).waitFor();
    await page.keyboard.press("Escape");
    assert.equal(await page.getByRole("dialog").count(), 0);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "No horizontal overflow on stadium page");
    console.log("Stadium gallery, six photographs, and keyboard navigation passed at " + width + "px.");

    for (const [slug, count, headings] of [
      ["fresno-state-red-tractor-entrance", 4, ["A welcome rooted in the Valley", "The next generation of Valley fans"]],
      ["fresno-state-red-wave", 2, ["A little music between the plays"]],
    ]) {
      const result = await page.goto(base + "/experiences/" + slug);
      assert.equal(result?.status(), 200);
      const photos = page.getByRole("region", { name: /Fresno State.*photo gallery/ });
      await photos.getByText("1 / " + count, { exact: true }).waitFor();
      assert.equal(await photos.getByRole("button", { name: /^View photo / }).count(), count);
      for (const heading of headings) await page.getByRole("heading", { name: heading }).waitFor();
      for (let i = 1; i <= count; i++) {
        await photos.getByRole("button", { name: new RegExp("^View photo " + i + ":") }).click();
        await photos.getByText(i + " / " + count, { exact: true }).waitFor();
        const image = photos.locator("img").first();
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((img) => img.decode());
        assert.ok(await image.evaluate((img) => img.naturalHeight > img.naturalWidth));
        assert.ok(await image.getAttribute("alt"));
        await photos.getByText("Photo: Kimmy Sorensen", { exact: true }).waitFor();
      }
      await photos.getByRole("button", { name: "Open photograph full screen" }).click();
      await page.getByRole("dialog").waitFor();
      await page.keyboard.press("ArrowRight");
      await page.getByRole("dialog").getByText("1 of " + count, { exact: true }).waitFor();
      await page.keyboard.press("Escape");
      assert.equal(await page.getByRole("dialog").count(), 0);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      console.log("Fresno State gallery " + slug + ", " + count + " photographs passed at " + width + "px.");
    }

    const sample = await page.goto(base + "/schools/sample-university");
    assert.equal(sample?.status(), 200, "Expected a fixture school with no published rivalry");
    await page.getByRole("heading", { name: "Sample University", level: 1 }).waitFor();
    const sampleExperience = page.getByRole("link", { name: /Sample Game Day.*Explore the experience/i });
    await activateWithKeyboard(page, sampleExperience, "/experiences/sample-game-day");
    await page.getByRole("heading", { name: "Sample Game Day", level: 1 }).waitFor();
    const main = page.getByRole("main");
    assert.equal(await main.getByRole("region", { name: "Another story worth discovering" }).count(), 0);
    assert.equal(await main.locator('a[href^="/rivalries/"]').count(), 0, "No rivalry article means no rivalry button");
    assert.deepEqual(errors, []);
    console.log(`Visitor journey passed at ${width}px, including the school without a published rivalry.`);
    await page.close();
  }
} finally {
  await browser.close();
}
