/* eslint-disable @typescript-eslint/no-require-imports -- Offline review helper. */
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");
const cache = new Map();

function loadTypeScript(file) {
  const absolute = path.resolve(root, file);
  if (cache.has(absolute)) return cache.get(absolute).exports;
  const loaded = { exports: {} };
  cache.set(absolute, loaded);
  const code = ts.transpileModule(fs.readFileSync(absolute, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const localRequire = (name) => {
    if (!name.startsWith(".")) return require(name);
    return loadTypeScript(path.resolve(path.dirname(absolute), name + ".ts"));
  };
  new Function("module", "exports", "require", code)(loaded, loaded.exports, localRequire);
  return loaded.exports;
}

const registry = loadTypeScript("lib/rivalries/verifiedPilots.ts");
const { expandedRivalries } = loadTypeScript("lib/rivalries/expandedPairs.ts");
const { waveOneRivalries } = loadTypeScript("lib/rivalries/waveOnePairs.ts");
const { waveTwoRivalries } = loadTypeScript("lib/rivalries/waveTwoPairs.ts");
const { waveThreeRivalries } = loadTypeScript("lib/rivalries/waveThreePairs.ts");
const { fixtureTables } = loadTypeScript("lib/preview/fixtures.ts");
const existing = [...registry.pilotRivalries, ...expandedRivalries];
const newRivalries = [...waveOneRivalries, ...waveTwoRivalries, ...waveThreeRivalries];
const allRivalries = [...existing, ...newRivalries];
const profiles = Object.entries(registry.pilotSchools).map(([slug, name]) => ({
  slug,
  name,
  cards: registry.getPilotRivalriesForSchool(slug).map(({ rivalry, opponentSlug, opponentName }) => ({
    ...rivalry,
    opponentSlug,
    opponentName,
  })),
}));

module.exports = { ...registry, existing, newRivalries, allRivalries, profiles, fixtureTables };
if (require.main === module) {
  process.stdout.write(JSON.stringify({ totalRelationships: allRivalries.length, profiles }, null, 2) + "\n");
}
