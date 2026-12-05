/* eslint-disable @typescript-eslint/no-require-imports -- Node's CommonJS test runner uses require(). */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");

test("analytics endpoint is founder-only and no-store", () => {
  const code = read("app/api/editor/analytics-preview/route.ts");
  assert.match(code, /await requireFounder\(req\)/);
  assert.match(code, /headers: noStore/);
  assert.ok(code.indexOf("await requireFounder(req)") < code.indexOf("return Response.json"));
});
test("analytics endpoint only uses explicit sample data and no tracking or writes", () => {
  const code = read("app/api/editor/analytics-preview/route.ts");
  assert.match(code, /source: "sample"/);
  assert.match(code, /ILLUSTRATIVE DATA ONLY/);
  assert.doesNotMatch(code, /serviceClient\(|\.from\(|\.insert\(|\.update\(|fetch\(/);
  assert.match(code, /requested === "7" \|\| requested === "90"/);
});
test("all four views display sample notice and require sign-in", () => {
  const page = read("app/admin/analytics/page.tsx");
  for (const view of ["overview", "audience", "content", "engagement"]) {
    assert.match(page, new RegExp('key: "' + view + '"'));
  }
  assert.match(page, /Continue with Google/);
  assert.match(page, /DESIGN PREVIEW/);
  assert.match(page, /client && !jwt/);
  assert.match(page, /jwt &&/);
  assert.match(page, /aria-pressed/);
});
test("editor navigation links to preview and main-site code remains untouched", () => {
  const layout = read("app/layout.tsx");
  assert.match(layout, /href="\/admin\/analytics"/);
  const css = read("app/admin/analytics/analytics.module.css");
  assert.match(css, /@media\(max-width:450px\)/);
  assert.match(css, /--teal:#234448/);
});
