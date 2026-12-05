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
  assert.deepEqual(pub.git.deploymentEnabled,{main:true,"**":false});
  assert.equal(pub.crons.find(x=>x.path==="/api/cron/editor-digest").schedule,"0 16 * * 5");
});
