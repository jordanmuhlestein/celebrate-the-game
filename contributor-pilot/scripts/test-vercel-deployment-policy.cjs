/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS regression test fixture. */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname,"..");
const editor = JSON.parse(fs.readFileSync(path.join(root,"vercel.json"),"utf8"));
const pub = JSON.parse(fs.readFileSync(path.join(root,"..","vercel.json"),"utf8"));
test("editor auto deploys only protected release branch", () => {
  assert.deepEqual(editor.git.deploymentEnabled,{
    "release/ctg-editor-protected-2026-12-04":true,"**":false
  });
  for (const branch of ["main","feature/ctg-founder-analytics-phase1-prototype-2026-12-05","research/issue80-experience-recovery-2026-12-05"]) {
    assert.notEqual(editor.git.deploymentEnabled[branch],true);
  }
});
test("public app does not automatically deploy editor release branch", () => {
  assert.equal(pub.git.deploymentEnabled.main, true);
  assert.equal(pub.git.deploymentEnabled["**"], false);
  for (const [branch, enabled] of Object.entries(pub.git.deploymentEnabled)) {
    if (branch !== "main") assert.equal(enabled, false, `Legacy branch rule ${branch} must be denied`);
  }
  assert.equal(pub.crons, undefined, "Editor release must not acquire the public-site cron configuration");
});
