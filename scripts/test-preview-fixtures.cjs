/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const { test } = require("node:test");
const ts = require("typescript");

function loadTypeScript(path, env = {}) {
  const exports = {};
  const code = ts.transpileModule(readFileSync(resolve(__dirname, "..", path), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const load = (name) => name === "./fixtures" ? loadTypeScript("lib/preview/fixtures.ts") : require(name);
  new Function("exports", "require", "process", code)(exports, load, { env });
  return exports;
}

function config(env) {
  return loadTypeScript("next.config.ts", env).default;
}

test("Vercel previews and explicit local fixtures select the offline client", async () => {
  for (const env of [{ VERCEL_ENV: "preview" }, { VERCEL: "1" }, { CTG_PREVIEW_FIXTURES: "1" }]) {
    const preview = config(env);
    assert.equal(preview.env.NEXT_PUBLIC_CTG_FIXTURE_MODE, "1");
    assert.equal(preview.turbopack.resolveAlias["@/lib/supabase"], "./lib/preview/fixture-client.ts");
    const [{ headers }] = await preview.headers();
    const policy = headers.find(({ key }) => key === "Content-Security-Policy").value;
    assert.match(policy, /default-src 'self'/);
    assert.match(policy, /connect-src 'self'/);
    assert.match(policy, /form-action 'none'/);
  }
});

test("fixture builds reject inherited database credentials and cannot select fixture mode in Vercel Production", () => {
  for (const name of ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY", "DATABASE_URL", "POSTGRES_URL"]) {
    assert.throws(() => config({ VERCEL_ENV: "preview", [name]: "build-test-marker" }), /without database credentials/);
  }
  assert.throws(() => config({ VERCEL_ENV: "production", CTG_PREVIEW_FIXTURES: "1" }), /cannot be used/);
  const production = config({ VERCEL_ENV: "production", NEXT_PUBLIC_SUPABASE_URL: "live-test-marker" });
  assert.equal(production.env.NEXT_PUBLIC_CTG_FIXTURE_MODE, "0");
  assert.equal(production.turbopack, undefined);
  assert.equal(production.headers, undefined);
});

test("fixture queries provide the sample pages and fail closed for mutations", async () => {
  const { supabase } = loadTypeScript("lib/preview/fixture-client.ts");
  const { data } = await supabase.from("schools").select().eq("ConferenceID", 1).order("SchoolName");
  assert.deepEqual(data.map((school) => school.SchoolSlug), ["boston-college", "clemson", "duke", "florida-state"]);
  assert.equal(supabase.from("schools").select().eq("SchoolSlug", "no-such-school").single().data, null);
  assert.throws(() => supabase.from("feedback").insert([{ feedbacktext: "must stay offline" }]), /read-only fixture/);
  assert.equal(supabase.from("schools").update, undefined);
  assert.equal(supabase.from("schools").delete, undefined);
  assert.equal(supabase.from("schools").upsert, undefined);
  assert.equal(supabase.rpc, undefined);
});

test("BYU pilot pages resolve from read-only preview fixtures", async () => {
  const { supabase } = loadTypeScript("lib/preview/fixture-client.ts");
  const { data: school } = supabase.from("schools").select().eq("SchoolSlug", "brigham-young").single();
  assert.ok(school);

  const { data: experiences } = await supabase.from("experiences").select().eq("school_id", school.SchoolID).order("display_order");
  assert.deepEqual(experiences.map((experience) => experience.experience_slug), ["cougar-walk", "cougartail"]);
  assert.ok(experiences.every((experience) => experience.schools.SchoolSlug === "brigham-young"));
});
