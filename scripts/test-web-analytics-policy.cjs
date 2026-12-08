/* eslint-disable @typescript-eslint/no-require-imports -- Node native test runner. */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root,file), "utf8");

test("Web Analytics is installed consistently and pinned for reliable deployment", () => {
  const pkg = JSON.parse(read("package.json"));
  const lock = JSON.parse(read("package-lock.json"));
  assert.equal(pkg.dependencies["@vercel/analytics"], "2.0.1");
  assert.equal(lock.packages[""].dependencies["@vercel/analytics"], "2.0.1");
  assert.equal(lock.packages["node_modules/@vercel/analytics"].version, "2.0.1");
  assert.equal(lock.packages["node_modules/@vercel/analytics"].license, "MIT");
  assert.match(lock.packages["node_modules/@vercel/analytics"].integrity, /^sha512-/);
});

test("only the actual public production site loads Web Analytics", () => {
  const layout = read("app/layout.tsx");
  assert.match(layout, /import \{ Analytics \} from ["']@vercel\/analytics\/next["']/);
  assert.equal((layout.match(/<Analytics\s*\/>/g) || []).length, 1);
  assert.match(layout, /process\.env\.VERCEL_ENV\s*===\s*"production"/);
  assert.match(layout, /process\.env\.NEXT_PUBLIC_CTG_FIXTURE_MODE\s*!==\s*"1"/);
  assert.match(layout, /process\.env\.CTG_PREVIEW_FIXTURES\s*!==\s*"1"/);
  assert.match(layout, /<SiteFooter\s*\/>/);
  assert.doesNotMatch(layout, /track\s*\(|beforeSend|analyticsId=/);
});

test("deployment gating preserves only main as an automatic public deployment", () => {
  const cfg = JSON.parse(read("vercel.json"));
  assert.equal(cfg.git.deploymentEnabled.main, true);
  assert.equal(cfg.git.deploymentEnabled["**"], false);
});
