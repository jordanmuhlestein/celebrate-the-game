/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
function read(relative) { return readFileSync(path.resolve(__dirname, "..", relative), "utf8"); }
function loadIntake(env = {}) {
  const code = ts.transpileModule(read("lib/contributions/intake.ts"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const holder = { exports: {} };
  new Function("module", "exports", "require", "process", code)(
    holder, holder.exports, (name) => name === "server-only" ? {} : require(name), { env },
  );
  return holder.exports;
}
function environment(extra = {}) {
  return {
    CTG_CONTRIBUTE_INTAKE_ENABLED: "1",
    CTG_CONTRIBUTE_MODE: "public_beta", VERCEL_ENV: "production",
    CTG_CONTRIBUTE_SITE_ORIGIN: "https://celebratethegame.org",
    CTG_CONTRIBUTE_DB_URL: "https://wkgyajmdxygnbfwxdgrz.supabase.co",
    NEXT_PUBLIC_SUPABASE_URL: "https://otherprojectproject.supabase.co",
    CTG_CONTRIBUTE_DB_SECRET_KEY: "sb_secret_" + "a".repeat(36),
    CTG_CONTRIBUTE_RATE_SECRET: "a".repeat(64),
    CTG_CONTRIBUTE_REPURPOSED_DB_APPROVED: "1",
    ...extra,
  };
}
test("intake fails closed unless fully configured on production and isolated from core school data", () => {
  const f = loadIntake();
  for (const settings of [
    { CTG_CONTRIBUTE_INTAKE_ENABLED: "0" },
    { CTG_CONTRIBUTE_MODE: "pilot" },
    { VERCEL_ENV: "preview" },
    { VERCEL_ENV: undefined },
    { CTG_PREVIEW_FIXTURES: "1" },
    { NEXT_PUBLIC_CTG_FIXTURE_MODE: "1" },
    { CTG_CONTRIBUTE_DB_SECRET_KEY: undefined },
    { CTG_CONTRIBUTE_SITE_ORIGIN: "https://attacker.test" },
    { CTG_CONTRIBUTE_DB_URL: "https://uvyojkqnuaxxellhomsp.supabase.co" },
    { CTG_CONTRIBUTE_DB_URL: "https://otherprojectproject.supabase.co" },
    { CTG_CONTRIBUTE_RATE_SECRET: undefined },
    { CTG_CONTRIBUTE_REPURPOSED_DB_APPROVED: undefined },
  ]) {
    assert.throws(() => f.requireIntakeConfiguration(environment(settings)));
  }
  assert.equal(f.requireIntakeConfiguration(environment()).origin, "https://celebratethegame.org");
  assert.throws(() => f.requireIntakeConfiguration(environment({ CTG_CONTRIBUTE_DB_SECRET_KEY: undefined })));
});
test("same-origin check denies cross-site requests", () => {
  const f = loadIntake();
  const config = f.requireIntakeConfiguration(environment());
  const req = (origin, url, site) => ({
    url, headers: new Headers({ origin, "sec-fetch-site": site }),
  });
  assert.doesNotThrow(() => f.requireSameOrigin(req("https://celebratethegame.org",
    "https://celebratethegame.org/api/contribute", "same-origin"), config));
  assert.throws(() => f.requireSameOrigin(req("https://evil.example",
    "https://celebratethegame.org/api/contribute", "cross-site"), config));
  assert.throws(() => f.requireSameOrigin(req("https://celebratethegame.org",
    "https://evil.example/api/contribute", "same-origin"), config));
});
test("validation accepts only text with mission consent, safe CTG links, and optional identity", () => {
  const f = loadIntake();
  const baseline = {
    kind: "story", school_name: "University of Joy", description: "A verified campus tradition.",
    mission_attested: true,
  };
  assert.equal(f.validateTextContribution(baseline).kind, "story");
  for (const bad of [
    { kind: "photo" }, { mission_attested: false }, { website_url: "bot trap" },
    { school_name: "X" }, { description: "" },
    { contributor_role: "official_without_verification" },
    { email_updates_opt_in: true },
  ]) assert.throws(() => f.validateTextContribution({ ...baseline, ...bad }));
  const correction = { ...baseline, kind: "correction",
    proposed_correction_url: "https://celebratethegame.org/experiences/cougar-walk" };
  assert.match(f.validateTextContribution(correction).proposed_correction_url, /cougar-walk/);
  for (const url of [
    "https://evil.example/experiences/cougar-walk",
    "http://celebratethegame.org/schools/utah",
    "https://celebratethegame.org.evil.example/schools/utah",
    "https://celebratethegame.org:8443/schools/utah",
    "https://celebratethegame.org/",
  ]) assert.throws(() => f.validateTextContribution({ ...correction, proposed_correction_url: url }));
});
test("public beta needs no invitations, yet private receipts stay hashed and fragments-only", () => {
  const f = loadIntake();
  const receipt = f.newStatusToken();
  assert.match(receipt.token, /^[A-Za-z0-9_-]{40,60}$/);
  assert.equal(receipt.tokenHash, f.statusHash(receipt.token));
  const api = read("app/api/contribute/route.ts");
  const form = read("app/contribute/ContributionPreviewForm.tsx");
  assert.match(api, /\/contribute\/status#token=/);
  assert.match(read("app/api/contribute/status/route.ts"), /ctg_pilot_get_status/);
  assert.match(api, /ctg_pilot_enqueue/);
  assert.doesNotMatch(form, /name="invite"|data.get\("invite"\)/);
  assert.doesNotMatch(api, /verifyPilotInvitation/);
});
test("rate-limit input uses Vercel-normalized IP headers, not a visitor-supplied value", () => {
  const f = loadIntake({ VERCEL_ENV: "production" });
  const req = { headers: new Headers({ "x-vercel-forwarded-for": "198.51.100.2" }) };
  assert.match(f.visitorDigest(req, "s".repeat(40)), /^[a-f0-9]{64}$/);
  assert.throws(() => f.visitorDigest({ headers: new Headers() }, "s".repeat(40)));
});
test("no photo upload or server secret leaks to the front end", () => {
  const api = read("app/api/contribute/route.ts");
  const form = read("app/contribute/ContributionPreviewForm.tsx");
  for (const p of ["lib/contributions/intake.ts", "app/api/contribute/route.ts", "app/api/contribute/status/route.ts"]) {
    const code = read(p);
    assert.doesNotMatch(code, /NEXT_PUBLIC_CTG_CONTRIBUTE_DB_SECRET_KEY/);
    assert.doesNotMatch(code, /storage\.from|\.upload\(/);
  }
  assert.doesNotMatch(form, /type="file"/);
  assert.match(form, /name="website_url"/);
  assert.match(form, /mission_attested: agrees/);
  assert.match(form, /if \(!intakeEnabled \|\| kind === "photo" \|\| busy\) return;/);
  assert.match(api, /requireIntakeConfiguration\(\)/);
});
test("school and article CTAs use first-party links but stay gated on live production", () => {
  const school = read("app/schools/[slug]/page.tsx");
  const experience = read("app/experiences/[slug]/page.tsx");
  const rivalry = read("app/rivalries/[id]/page.tsx");
  const links = read("components/contributions/ContributionLinks.tsx");
  assert.match(school, /<ContributionLinks/);
  assert.match(experience, /<ContributionLinks/);
  assert.match(rivalry, /<ContributionLinks/);
  assert.match(links, /CTG_CONTRIBUTE_LINKS_ENABLED === "1"/);
  assert.match(links, /NEXT_PUBLIC_CTG_FIXTURE_MODE === "1"/);
  assert.match(links, /URLSearchParams/);
  const config = JSON.parse(read("vercel.json"));
  assert.equal(config.git.deploymentEnabled["feature/ctg-contribute-integration-phase3-2026-12-04"], false);
  assert.equal(config.git.deploymentEnabled["release/ctg-contributor-text-beta-2026-12-04"], false);
});

test("private receipt status stays available when intake is paused (but previews still fail closed)", () => {
  const f = loadIntake();
  const paused = environment({ CTG_CONTRIBUTE_INTAKE_ENABLED: "0" });
  assert.throws(() => f.requireIntakeConfiguration(paused));
  assert.equal(f.requireIntakeConfiguration(paused, { allowPaused: true }).origin, "https://celebratethegame.org");
  assert.throws(() => f.requireIntakeConfiguration({ ...paused, VERCEL_ENV: "preview" }, { allowPaused: true }));
  assert.match(read("app/api/contribute/status/route.ts"), /allowPaused: true/);
});

test("photo interest requires contact information and reaches the private story queue", () => {
  const { validateTextContribution } = loadIntake();
  const story = {kind: "story", mission_attested: true, school_name: "BYU",
    description: "A game day tradition", photo_follow_up: true};
  assert.throws(() => validateTextContribution(story), /email for photo follow-up/);
  const accepted = validateTextContribution({...story, contributor_email: "fan@example.com",
    evidence_notes: "I took the photo last fall."});
  assert.match(accepted.evidence_notes, /^Photo follow-up requested/);
  assert.match(accepted.evidence_notes, /I took the photo last fall[.]$/);
  assert.equal(accepted.email_updates_opt_in, false);
  assert.throws(() => validateTextContribution({...story, photo: "image"}), /aren't being accepted/);
});
