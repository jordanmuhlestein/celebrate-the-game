import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const build = ".next";
const readJSON = (path) => JSON.parse(readFileSync(join(build, path), "utf8"));
const required = readJSON("required-server-files.json");
assert.equal(required.config.env.NEXT_PUBLIC_CTG_FIXTURE_MODE, "1", "Expected a fixture build");
const headers = readJSON("routes-manifest.json").headers.flatMap((route) => route.headers);
assert.ok(headers.some(({ key, value }) =>
  key === "Content-Security-Policy" &&
  value.includes("default-src 'self'") &&
  value.includes("connect-src 'self'") &&
  value.includes("form-action 'none'"),
));

const backendPatterns = [
  /(?:https?|postgres(?:ql)?):\/\/[^\s"'<>]*\.supabase\.(?:co|in|net)\b/i,
  /NEXT_PUBLIC_SUPABASE_(?:URL|ANON_KEY)|@supabase\/supabase-js|sb_secret_|sb_publishable_/,
];
let scanned = 0;
function scan(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) scan(path);
    else if (/\.(?:[cm]?js|json|html|rsc|body|meta|map)$/.test(path)) {
      const content = readFileSync(path, "utf8");
      assert.ok(!backendPatterns.some((pattern) => pattern.test(content)), `Backend reference in ${path}`);
      scanned++;
    }
  }
}
scan(join(build, "server"));
scan(join(build, "static"));
assert.ok(scanned > 0);
assert.ok(!backendPatterns.some((pattern) => pattern.test(JSON.stringify(required.config))));
console.log(`Checked ${scanned} browser and server artifacts and the build configuration. No live Supabase references found.`);
