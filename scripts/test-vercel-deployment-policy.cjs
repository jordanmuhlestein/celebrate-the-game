/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS regression test fixture. */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const config = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "vercel.json"), "utf8"));

test("public site auto-deploys only approved main merges", () => {
  const rules = config.git?.deploymentEnabled;
  assert.equal(rules.main, true, "main remains the only automatic public release");
  assert.equal(rules["**"], false, "all other branches are denied");
  for (const [branch, enabled] of Object.entries(rules)) {
    if (branch !== "main") assert.equal(enabled, false, `Legacy rule ${branch} must not create a deployment`);
  }
  const allowed = ["main"];
  const blocked = [
    "feature/ctg-founder-analytics-phase1-prototype-2026-12-05",
    "feature/ctg-vercel-branch-gates-2026-12-05",
    "fix/article-layout",
    "research/issue80-experience-recovery-2026-12-05",
    "work/photo-contributions-private-pilot-2026-12-04",
    "release/ctg-editor-protected-2026-12-04",
    "release/another",
    "develop",
    "main-copy"
  ];
  for (const branch of allowed) assert.equal(rules[branch], true, branch);
  for (const branch of blocked) assert.notEqual(rules[branch], true, branch);
});

test("deployment gates preserve unrelated production cron configuration", () => {
  assert.ok(Array.isArray(config.crons));
  assert.deepEqual(config.crons.find(job => job.path === "/api/cron/editor-digest"), {
    path: "/api/cron/editor-digest",
    schedule: "0 16 * * 5"
  });
  assert.equal(config.$schema, "https://openapi.vercel.sh/vercel.json");
});
