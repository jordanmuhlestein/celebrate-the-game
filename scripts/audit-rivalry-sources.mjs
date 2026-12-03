// Read-only network check for university source links. No credentials or database access.
// Usage: node scripts/audit-rivalry-sources.mjs [--max 208]
// Diagnostic only: institutional sites can block CI automation without a broken public link.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { mkdirSync } from "node:fs";
const files = ["verifiedPilots.ts","expandedPairs.ts","waveOnePairs.ts","waveTwoPairs.ts","waveThreePairs.ts","waveFourPairs.ts","waveFivePairs.ts","final36PairsA.ts","final36PairsB.ts"];
const sources = new Map();
for (const file of files) {
  const body = readFileSync("lib/rivalries/" + file, "utf8");
  const matches = [...body.matchAll(/href:\s*"([^"]+)"/g), ...body.matchAll(/"href":\s*"([^"]+)"/g)];
  for (const match of matches) {
    const url = match[1];
    if (!url.startsWith("https://")) throw new Error("Unexpected source URL in " + file);
    if (!sources.has(url)) sources.set(url, new Set());
    sources.get(url).add(file);
  }
}
// School-color palette sources are part of the same source-link diagnostic.
// This keeps Army's founder-approved secondary source visible alongside the
// institutional school-color references without implying equal authority.
const colorPalettes = JSON.parse(readFileSync("lib/verifiedSchoolColorPalettes.json", "utf8"));
for (const [slug, contexts] of Object.entries(colorPalettes)) {
  for (const [kind, palette] of Object.entries(contexts)) {
    const references = [palette.source, ...(palette.supportingSources ?? [])].filter(Boolean);
    for (const reference of references) {
      const url = reference.href;
      if (!url.startsWith("https://")) throw new Error("Unexpected source URL in " + slug + "/" + kind);
      if (!sources.has(url)) sources.set(url, new Set());
      sources.get(url).add("lib/verifiedSchoolColorPalettes.json:" + slug + "/" + kind);
    }
  }
}
// Include founder-review candidates in the diagnostic without publishing them.
// These Markdown source URLs are not part of the live full-article registry.
const reviewDir = "research/rivalries/short-only-12/features";
for (const file of readdirSync(reviewDir).filter((name) => name.endsWith(".md"))) {
  const body = readFileSync(reviewDir + "/" + file, "utf8");
  const citations = [...body.matchAll(/\]\((https:\/\/[^)\s]+)\)/g)];
  for (const match of citations) {
    const url = match[1];
    if (!sources.has(url)) sources.set(url, new Set());
    sources.get(url).add(reviewDir + "/" + file);
  }
}

const maxIndex = process.argv.indexOf("--max");
const maximum = maxIndex >= 0 ? Number(process.argv[maxIndex+1]) : sources.size;
if (!Number.isInteger(maximum) || maximum < 1) throw Error("Invalid --max");
const urls = [...sources.keys()].slice(0, maximum);
const rows = Array(urls.length);
let next = 0;
async function check(url) {
  const attempts = ["HEAD", "GET"];
  for (const method of attempts) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    try {
      const response = await fetch(url, {
        method, redirect: "follow", signal: controller.signal,
        headers: { "user-agent": "CelebrateTheGame-EditorialSourceCheck/1.0 (+https://celebratethegame.org)" }
      });
      // 403/429 frequently indicate institutional bot protection: flag for manual verification.
      if (method === "HEAD" && [403,405,429,501].includes(response.status)) continue;
      return { status: response.status, outcome: response.ok ? "reachable" : [403,429].includes(response.status) ? "blocked-or-rate-limited" : "review", finalUrl: response.url };
    } catch (error) {
      if (method === "GET") return { status: null, outcome: "network-error", error: String(error).slice(0,180) };
    } finally {
      clearTimeout(timeout);
    }
  }
  return { status: null, outcome: "review" };
}
async function worker() {
  while (true) {
    const index = next++;
    if (index >= urls.length) return;
    const url = urls[index];
    rows[index] = { url, files: [...sources.get(url)], ...await check(url) };
  }
}
await Promise.all(Array.from({ length: 8 }, worker));
mkdirSync("artifacts", { recursive: true });
writeFileSync("artifacts/rivalry-source-links.json", JSON.stringify({ checkedAt: new Date().toISOString(), totalReferences: sources.size, checked: rows.length, results: rows }, null, 2) + "\n");
const totals = Object.fromEntries(["reachable","review","blocked-or-rate-limited","network-error"].map(k=>[k, rows.filter(r=>r.outcome === k).length]));
const summary = "# Rivalry source link diagnostic\n\n" +
  "URLs inspected: " + rows.length + " / " + sources.size + "\n\n" +
  Object.entries(totals).map(([k,v])=>"- " + k + ": " + v).join("\n") + "\n\n" +
  "## Exceptions requiring editorial inspection\n\n" +
  rows.filter(r=>r.outcome!=="reachable").map(r=>"- [" + (r.status ?? "network") + "] " + r.url + " (" + r.outcome + ")").join("\n") + "\n";
writeFileSync("artifacts/rivalry-source-links.md", summary);
console.log(summary);
console.log("Detailed report: artifacts/rivalry-source-links.json");
