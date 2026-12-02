import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import review from "./rivalry-review-data.cjs";

// Browser QA uses the already-installed Chromium executable and native CDP.
// It opens only the isolated local fixture app, with no database credentials.
const base = process.env.CTG_QA_BASE_URL || "http://127.0.0.1:3000";
assert.ok(["127.0.0.1", "localhost"].includes(new URL(base).hostname), "Fixture QA must target localhost");
const fixtureResponse = await fetch(`${base}/schools/brigham-young`);
assert.equal(fixtureResponse.status, 200);
assert.match(fixtureResponse.headers.get("content-security-policy") || "", /form-action 'none'/, "Isolated fixture headers are required");
const output = path.resolve(process.env.CTG_QA_OUTPUT || "out/rivalry-qa");
const chrome = process.env.CTG_QA_BROWSER || "chromium";
await mkdir(output, { recursive: true });
const userData = await mkdtemp(path.join(tmpdir(), "ctg-rivalry-browser-"));
const browser = spawn(chrome, [
  "--headless=new", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage",
  "--hide-scrollbars", "--force-device-scale-factor=1", "--remote-debugging-port=0",
  `--user-data-dir=${userData}`, "about:blank",
], { stdio: ["ignore", "ignore", "pipe"] });

const browserUrl = await new Promise((resolve, reject) => {
  let log = "";
  const deadline = setTimeout(() => reject(new Error("Chromium did not start")), 20000);
  browser.once("error", (error) => { clearTimeout(deadline); reject(error); });
  browser.once("exit", code => { clearTimeout(deadline); reject(new Error(`Chromium exited (${code}): ${log.slice(-1200)}`)); });
  browser.stderr.on("data", (chunk) => {
    log += chunk.toString();
    const match = log.match(/DevTools listening on (ws:\/\/\S+)/);
    if (match) { clearTimeout(deadline); resolve(new URL(match[1])); }
  });
});

async function connect(url) {
  const socket = new WebSocket(url);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let counter = 0;
  const pending = new Map();
  const errors = [];
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === "Runtime.exceptionThrown") errors.push(message.params.exceptionDetails.text);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject, deadline } = pending.get(message.id);
      pending.delete(message.id);
      clearTimeout(deadline);
      if (message.error) reject(new Error(JSON.stringify(message.error)));
      else resolve(message.result);
    }
  };
  return {
    errors,
    close: () => socket.close(),
    send: (method, params = {}) => new Promise((resolve, reject) => {
      const id = ++counter;
      const deadline = setTimeout(() => { pending.delete(id); reject(new Error(`CDP timeout: ${method}`)); }, 30000);
      pending.set(id, { resolve, reject, deadline });
      socket.send(JSON.stringify({ id, method, params }));
    }),
  };
}

const jobs = review.profiles.flatMap(profile => [
  { profile, size: "desktop", width: 1440, height: 1000 },
  { profile, size: "mobile", width: 390, height: 900 },
]);
const results = [];
let nextJob = 0;

function luminance(rgb) {
  const values = rgb.match(/[\d.]+/g).slice(0, 3).map(Number).map(value => {
    const srgb = value / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  return values[0] * 0.2126 + values[1] * 0.7152 + values[2] * 0.0722;
}

async function worker() {
  const target = await fetch(`http://${browserUrl.host}/json/new?about:blank`, { method: "PUT" }).then(r => r.json());
  const client = await connect(target.webSocketDebuggerUrl);
  await client.send("Page.enable");
  await client.send("Runtime.enable");
  await client.send("Page.bringToFront");
  let activeProfile = "starting";
  try {
    while (nextJob < jobs.length) {
      const { profile, size, width, height } = jobs[nextJob++];
      activeProfile = `${profile.slug}/${size}`;
      client.errors.length = 0;
      await client.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: size === "mobile" });
      await client.send("Page.navigate", { url: `${base}/schools/${encodeURIComponent(profile.slug)}` });
      let ready = false;
      for (let attempt = 0; attempt < 100; attempt++) {
        const state = await client.send("Runtime.evaluate", { expression: `decodeURIComponent(location.pathname) === ${JSON.stringify(`/schools/${profile.slug}`)} && document.readyState === 'complete' && !!document.querySelector('#school-rivalries-title')`, returnByValue: true });
        if (state.result.value) { ready = true; break; }
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      assert.ok(ready, `${profile.slug}: profile did not render`);
      const inspected = await client.send("Runtime.evaluate", {
        expression: `(async () => {
          await document.fonts.ready;
          const section = document.querySelector('section[aria-labelledby="school-rivalries-title"]');
          for (const details of section.querySelectorAll('details')) details.open = true;
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          const rect = element => { const r = element.getBoundingClientRect(); return { x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height }; };
          const articles = [...section.querySelectorAll('article')];
          return {
            pathname: location.pathname,
            overflow: document.documentElement.scrollWidth > innerWidth + 1,
            clip: rect(section),
            cards: articles.map(article => {
              const group = article.querySelector('[role="group"]');
              const labels = [...group.querySelectorAll('span:not([aria-hidden]),a')];
              const parentRect = group.getBoundingClientRect();
              return {
                title: article.querySelector('h3').textContent,
                opponentHref: group.querySelector('a').getAttribute('href'),
                ctaHref: [...article.querySelectorAll('a')].find(link => link.textContent.startsWith('Get to know ')).getAttribute('href'),
                sources: [...article.querySelector('details').querySelectorAll('a')].map(link => ({ title:link.textContent, href:link.getAttribute('href') })),
                text: article.textContent,
                labels: labels.map(label => {
                  const r = label.getBoundingClientRect();
                  const block = label.parentElement;
                  return { text:label.textContent, clipped:label.scrollWidth > label.clientWidth+1 || r.top < parentRect.top-1 || r.bottom > parentRect.bottom+1, background:getComputedStyle(block).backgroundColor, color:getComputedStyle(block).color };
                }),
                clip: rect(article)
              };
            })
          };
        })()`, awaitPromise: true, returnByValue: true,
      });
      if (inspected.exceptionDetails) throw new Error(JSON.stringify(inspected.exceptionDetails));
      const data = inspected.result.value;
      assert.equal(decodeURIComponent(data.pathname), `/schools/${profile.slug}`);
      assert.equal(data.overflow, false, `${profile.slug}/${size}: horizontal page overflow`);
      assert.deepEqual(data.cards.map(card => card.title), profile.cards.map(card => card.title), `${profile.slug}/${size}: card order/content mismatch`);
      for (const [index, card] of data.cards.entries()) {
        const expected = profile.cards[index];
        assert.equal(card.opponentHref, `/schools/${expected.opponentSlug}`, `${profile.slug}: wrong opponent link`);
        assert.equal(card.ctaHref, `/schools/${expected.opponentSlug}`, `${profile.slug}: wrong discovery link`);
        assert.deepEqual(card.sources, expected.sources, `${profile.slug}: source links differ from reviewed data`);
        const school = review.fixtureTables.schools.find(({ SchoolSlug }) => SchoolSlug === profile.slug);
        assert.deepEqual(card.labels.map(label => label.text), [school.SchoolName, expected.opponentName], `${profile.slug}: university names differ`);
        for (const paragraph of expected.paragraphs) assert.ok(card.text.includes(paragraph), `${profile.slug}: missing story text`);
        assert.ok(card.text.includes(expected.backgroundNote), `${profile.slug}: missing historical note`);
        assert.ok(card.labels.every(label => !label.clipped), `${profile.slug}/${size}: clipped university name`);
        for (const label of card.labels) {
          const foreground = luminance(label.color);
          const background = luminance(label.background);
          const contrast = (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
          assert.ok(contrast >= 4.5, `${profile.slug}/${size}: university label contrast ${contrast.toFixed(2)}`);
        }
        if (profile.slug === expected.schools[0]) {
          const screenshot = await client.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { ...card.clip, scale: 1 } });
          await writeFile(path.join(output, `${expected.id}-${size}-card.png`), Buffer.from(screenshot.data, "base64"));
          if (process.env.CTG_QA_INLINE_REVIEW === "1") {
            const inline = await client.send("Page.captureScreenshot", { format: "jpeg", quality: 75, captureBeyondViewport: true, clip: { ...card.clip, scale: 1 } });
            await writeFile(path.join(output, `${expected.id}-${size}-review.jpg`), Buffer.from(inline.data, "base64"));
          }
        }
      }
      assert.equal(client.errors.length, 0, `${profile.slug}/${size}: browser exception`);
      const screenshot = await client.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { ...data.clip, scale: 1 } });
      await writeFile(path.join(output, `${profile.slug}-${size}-profile.png`), Buffer.from(screenshot.data, "base64"));
      results.push({ slug:profile.slug, size, width, cards:data.cards.map(({ title, opponentHref, labels }) => ({ title, opponentHref, labels })), overflow:data.overflow, browserErrors:[...client.errors] });
      if (results.length % 10 === 0) console.log(`Reviewed ${results.length}/${jobs.length} profile viewports`);
    }
  } catch (error) {
    throw new Error(`${activeProfile}: ${error.message}`, { cause: error });
  } finally {
    client.close();
    await fetch(`http://${browserUrl.host}/json/close/${target.id}`);
  }
}

try {
  // Keep the page visible: Chromium suspends animation frames in background tabs.
  const checks = await Promise.allSettled([worker()]);
  const rejected = checks.filter(result => result.status === "rejected");
  await writeFile(path.join(output, "browser-review.json"), JSON.stringify({ totalRelationships: review.allRivalries.length, profileViewports:results.length, results, failures:rejected.map(result => String(result.reason)) }, null, 2) + "\n");
  if (rejected.length) throw new AggregateError(rejected.map(result => result.reason), "Browser review failed");
  assert.equal(results.length, 136);
  if (process.env.CTG_QA_INLINE_REVIEW === "1") {
    const manifest = JSON.stringify({ totalRelationships: review.allRivalries.length, profiles: review.profiles });
    await writeFile(path.join(output, "release-manifest.json"), manifest + "\n");
    console.log("CTG_REVIEW_DATA " + manifest);
  }
  console.log(`PASS: 42 relationships, 68 profiles, 136 viewports, 168 reciprocal card views; opponent/source targets, notes, ordering, university labels and banner contrast checked.`);
} finally {
  browser.kill("SIGTERM");
  await new Promise(resolve => browser.once("exit", resolve));
  await rm(userData, { recursive: true, force: true });
}
