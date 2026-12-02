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
  const load = (name) => {
    if (name === "./fixtures") return loadTypeScript("lib/preview/fixtures.ts");
    if (name === "./byuPilots") return loadTypeScript("lib/experiences/byuPilots.ts");
    if (name === "./southCarolinaPilots") return loadTypeScript("lib/experiences/southCarolinaPilots.ts");
    if (name === "./tennesseePilots") return loadTypeScript("lib/experiences/tennesseePilots.ts");
    if (name === "./texasPilots") return loadTypeScript("lib/experiences/texasPilots.ts");
    if (name === "./vanderbiltPilots") return loadTypeScript("lib/experiences/vanderbiltPilots.ts");
    return require(name);
  };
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
  for (const slug of ["boston-college", "clemson", "duke", "florida-state"]) {
    assert.ok(data.some((school) => school.SchoolSlug === slug), `Missing original ACC fixture ${slug}`);
  }
  assert.ok(data.length >= 4, "Expanded rivalry fixtures preserve the original school records");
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

test("South Carolina drafts are fixture-only, photo-free and uniquely routed", async () => {
  const { fixtureTables } = loadTypeScript("lib/preview/fixtures.ts");
  const { southCarolinaExperiencePilots } = loadTypeScript("lib/experiences/southCarolinaPilots.ts");
  const { getExperiencePilot } = loadTypeScript("lib/experiences/experiencePilots.ts");
  const { data: school } = supabaseFixtureClient().from("schools").select()
    .eq("SchoolSlug", "south-carolina").single();
  assert.ok(school);

  const rows = fixtureTables.experiences.filter((experience) => experience.school_id === school.SchoolID);
  const slugs = Object.keys(southCarolinaExperiencePilots);
  assert.deepEqual(rows.map((experience) => experience.experience_slug), slugs);
  assert.equal(new Set(slugs).size, 3);

  for (const slug of slugs) {
    const pilot = southCarolinaExperiencePilots[slug];
    const row = rows.find((experience) => experience.experience_slug === slug);
    const story = [pilot.opening, ...pilot.chapters.map((chapter) => chapter.text), pilot.closing].join(" ");
    const wordCount = story.match(/\b[\w’'-]+\b/g).length;
    assert.ok(row, `Missing fixture row for ${slug}`);
    assert.equal(row.schools.SchoolSlug, "south-carolina");
    assert.equal(pilot.photos.length, 0);
    assert.ok(pilot.chapters.every((chapter) => chapter.photoIndex === undefined));
    assert.ok(wordCount >= 300 && wordCount <= 500, `${slug} has ${wordCount} words`);
    assert.ok(pilot.sources.every((source) => source.url.startsWith("https://")));
    assert.deepEqual(getExperiencePilot("south-carolina", slug, true), pilot);
    assert.equal(getExperiencePilot("south-carolina", slug, false), undefined);
  }

  const { byuExperiencePilots } = loadTypeScript("lib/experiences/byuPilots.ts");
  assert.deepEqual(getExperiencePilot("brigham-young", "cougar-walk", false), byuExperiencePilots["cougar-walk"]);
});

test("Tennessee drafts are fixture-only, photo-free and uniquely routed", async () => {
  const { fixtureTables } = loadTypeScript("lib/preview/fixtures.ts");
  const { tennesseeExperiencePilots } = loadTypeScript("lib/experiences/tennesseePilots.ts");
  const { getExperiencePilot } = loadTypeScript("lib/experiences/experiencePilots.ts");
  const { data: school } = supabaseFixtureClient().from("schools").select()
    .eq("SchoolSlug", "tennessee").single();
  assert.ok(school);

  const rows = fixtureTables.experiences.filter((experience) => experience.school_id === school.SchoolID);
  const slugs = Object.keys(tennesseeExperiencePilots);
  assert.deepEqual(rows.map((experience) => experience.experience_slug), slugs);
  assert.equal(new Set(slugs).size, 3);

  for (const slug of slugs) {
    const pilot = tennesseeExperiencePilots[slug];
    const row = rows.find((experience) => experience.experience_slug === slug);
    const story = [pilot.opening, ...pilot.chapters.map((chapter) => chapter.text), pilot.closing].join(" ");
    const wordCount = story.match(/\b[\w’'-]+\b/g).length;
    assert.ok(row, `Missing fixture row for ${slug}`);
    assert.equal(fixtureTables.experiences.filter((experience) => experience.experience_slug === slug).length, 1);
    assert.equal(row.schools.SchoolSlug, "tennessee");
    assert.equal(pilot.photos.length, 0);
    assert.ok(pilot.chapters.every((chapter) => chapter.photoIndex === undefined));
    assert.ok(wordCount >= 300 && wordCount <= 500, `${slug} has ${wordCount} words`);
    assert.ok(pilot.sources.every((source) => source.url.startsWith("https://")));
    assert.deepEqual(getExperiencePilot("tennessee", slug, true), pilot);
    assert.equal(getExperiencePilot("tennessee", slug, false), undefined);
  }
});

test("Texas drafts are fixture-only, photo-free and uniquely routed", async () => {
  const { fixtureTables } = loadTypeScript("lib/preview/fixtures.ts");
  const { texasExperiencePilots } = loadTypeScript("lib/experiences/texasPilots.ts");
  const { getExperiencePilot } = loadTypeScript("lib/experiences/experiencePilots.ts");
  const { data: school } = supabaseFixtureClient().from("schools").select()
    .eq("SchoolSlug", "texas").single();
  assert.ok(school);

  const rows = fixtureTables.experiences.filter((experience) => experience.school_id === school.SchoolID);
  const slugs = Object.keys(texasExperiencePilots);
  assert.deepEqual(rows.map((experience) => experience.experience_slug), slugs);
  assert.equal(new Set(slugs).size, 3);

  for (const slug of slugs) {
    const pilot = texasExperiencePilots[slug];
    const row = rows.find((experience) => experience.experience_slug === slug);
    const story = [pilot.opening, ...pilot.chapters.map((chapter) => chapter.text), pilot.closing].join(" ");
    const wordCount = story.match(/\b[\w’'-]+\b/g).length;
    assert.ok(row, `Missing fixture row for ${slug}`);
    assert.equal(fixtureTables.experiences.filter((experience) => experience.experience_slug === slug).length, 1);
    assert.equal(row.schools.SchoolSlug, "texas");
    assert.equal(pilot.photos.length, 0);
    assert.ok(pilot.chapters.every((chapter) => chapter.photoIndex === undefined));
    assert.ok(wordCount >= 300 && wordCount <= 500, `${slug} has ${wordCount} words`);
    assert.ok(pilot.sources.every((source) => source.url.startsWith("https://")));
    assert.deepEqual(getExperiencePilot("texas", slug, true), pilot);
    assert.equal(getExperiencePilot("texas", slug, false), undefined);
  }
});

test("Vanderbilt drafts are fixture-only, photo-free and uniquely routed", async () => {
  const { fixtureTables } = loadTypeScript("lib/preview/fixtures.ts");
  const { vanderbiltExperiencePilots } = loadTypeScript("lib/experiences/vanderbiltPilots.ts");
  const { getExperiencePilot } = loadTypeScript("lib/experiences/experiencePilots.ts");
  const { data: school } = supabaseFixtureClient().from("schools").select()
    .eq("SchoolSlug", "vanderbilt").single();
  assert.ok(school);

  const rows = fixtureTables.experiences.filter((experience) => experience.school_id === school.SchoolID);
  const slugs = Object.keys(vanderbiltExperiencePilots);
  assert.deepEqual(rows.map((experience) => experience.experience_slug), slugs);
  assert.equal(new Set(slugs).size, 3);

  for (const slug of slugs) {
    const pilot = vanderbiltExperiencePilots[slug];
    const row = rows.find((experience) => experience.experience_slug === slug);
    const story = [pilot.opening, ...pilot.chapters.map((chapter) => chapter.text), pilot.closing].join(" ");
    const wordCount = story.match(/\b[\w’'-]+\b/g).length;
    assert.ok(row, `Missing fixture row for ${slug}`);
    assert.equal(fixtureTables.experiences.filter((experience) => experience.experience_slug === slug).length, 1);
    assert.equal(row.schools.SchoolSlug, "vanderbilt");
    assert.equal(pilot.photos.length, 0);
    assert.ok(pilot.chapters.every((chapter) => chapter.photoIndex === undefined));
    assert.ok(wordCount >= 300 && wordCount <= 500, `${slug} has ${wordCount} words`);
    assert.ok(pilot.sources.length >= 2, `${slug} needs corroborating source records`);
    assert.ok(pilot.sources.every((source) => source.url.startsWith("https://")));
    assert.deepEqual(getExperiencePilot("vanderbilt", slug, true), pilot);
    assert.equal(getExperiencePilot("vanderbilt", slug, false), undefined);
  }
});

function supabaseFixtureClient() {
  return loadTypeScript("lib/preview/fixture-client.ts").supabase;
}

test("Experience photo covers prefer featured photos and support future uploads", async () => {
  const { experiencePhotoCovers } = loadTypeScript("lib/experiences/experiencePhotoCovers.ts");
  const photos = [
    { experience_id: 26, photo_url: "/second.jpg", featured_flag: false, sort_order: 2 },
    { experience_id: 26, photo_url: "/first.jpg", featured_flag: true, sort_order: 1 },
    { experience_id: 9, photo_url: "/latest.jpg", featured_flag: false, sort_order: 10 },
    { experience_id: 9, photo_url: "/earliest.jpg", featured_flag: false, sort_order: 1 },
    { experience_id: 10, photo_url: null, featured_flag: true, sort_order: 0 },
  ];
  assert.deepEqual(experiencePhotoCovers(photos), {
    "9": "/earliest.jpg",
    "26": "/first.jpg",
  });
  assert.deepEqual(experiencePhotoCovers([]), {});
});

test("fixture photo lookups can filter by related Experience IDs without network access", async () => {
  const { supabase } = loadTypeScript("lib/preview/fixture-client.ts");
  const { data: photos } = await supabase.from("experience_photos")
    .select("experience_id, photo_url, featured_flag, sort_order")
    .in("experience_id", [1, 3, 4]);
  assert.ok(photos.length >= 1);
  assert.ok(photos.every((photo) => [1, 3, 4].includes(photo.experience_id)));
  const { data: notFound } = await supabase.from("experience_photos").select()
    .in("experience_id", [99999]);
  assert.equal(notFound.length, 0);
});


test("all 138 canonical school profiles resolve in isolated fixture mode without invented facts", async () => {
  const { fixtureTables } = loadTypeScript("lib/preview/fixtures.ts");
  const schools = fixtureTables.schools;
  assert.equal(schools.length, 138);
  assert.equal(new Set(schools.map((school) => school.SchoolSlug)).size, 138);
  for (const slug of ["temple", "air-force", "north-dakota-state", "sacramento-state", "wake-forest", "utah-state"]) {
    const found = schools.find((school) => school.SchoolSlug === slug);
    assert.ok(found, `Missing school fixture ${slug}`);
    assert.equal(found.PrimaryColor, null, `Do not invent official color swatches for ${slug}`);
    assert.equal(found.conferences, null, `Do not invent conference membership for ${slug}`);
  }
});
