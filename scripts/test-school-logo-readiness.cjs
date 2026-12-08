/* eslint-disable @typescript-eslint/no-require-imports */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

const filename = path.join(__dirname, "..", "lib", "schoolIdentity.ts");
const compiled = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const moduleExports = {};
vm.runInNewContext(compiled, {
  exports: moduleExports,
  module: { exports: moduleExports },
  Date,
  Object,
  RegExp,
  require: (name) => {
    if (name !== "./schoolColorPresentation") throw new Error("Unexpected dependency: " + name);
    return { getSchoolColorPresentation: () => ({ profile: { first: { hex: null }, second: { hex: null } } }) };
  },
}, { filename: "schoolIdentity.compiled.cjs" });

const { approvedSchoolLogos, getApprovedSchoolLogo } = moduleExports;
const date = new Date("2026-12-08T12:00:00Z");
const license = (overrides = {}) => ({
  schoolSlug: "example-school",
  schoolName: "Example School",
  status: "approved",
  licensor: "Authorized university office",
  licenseReference: "signed-permission-2026-01",
  approvedAt: "2026-12-01",
  permittedUses: ["profile", "directory"],
  assets: [{
    src: "/approved-school-logos/example-school/authorized.png",
    variant: "primary",
    background: "ivory",
    assetSource: "directly supplied by authorized office",
    assetApprovalReference: "asset-clearance-001",
    permittedUses: ["profile"],
  }],
  ...overrides,
});
const resolve = (record, use = "profile", now = date) =>
  getApprovedSchoolLogo("example-school", use, now, { "example-school": record });

test("published registry has no logo approvals", () => {
  assert.equal(Object.keys(approvedSchoolLogos).length, 0);
  assert.equal(getApprovedSchoolLogo("example-school", "profile", date), null);
});

test("valid narrowly scoped license is eligible only for specified placement", () => {
  assert.equal(resolve(license()).src, "/approved-school-logos/example-school/authorized.png");
  assert.equal(resolve(license(), "directory"), null);
  assert.equal(resolve(license(), "rivalry"), null);
});

test("never display pending, expired, revoked, or mismatched school approvals", () => {
  for (const status of ["pending", "expired", "revoked"]) {
    assert.equal(resolve(license({ status })), null);
  }
  assert.equal(resolve(license({ schoolSlug: "wrong-school" })), null);
});

test("never display invalid, missing, future, or lapsed dates", () => {
  assert.equal(resolve(license({ approvedAt: "" })), null);
  assert.equal(resolve(license({ approvedAt: "2026-02-30" })), null);
  assert.equal(resolve(license({ approvedAt: "2026-12-20" })), null);
  assert.equal(resolve(license({ effectiveAt: "2026-12-20" })), null);
  assert.equal(resolve(license({ expiresAt: "2026-12-07" })), null);
  assert.equal(resolve(license({ expiresAt: "not-a-date" })), null);
  assert.ok(resolve(license({ expiresAt: "2026-12-08" })));
});

test("website use is not blanket permission for merchandise or social media", () => {
  assert.equal(resolve(license(), "homepage"), null);
  assert.equal(resolve(license({ permittedUses: [] })), null);
  assert.equal(resolve(license({ licenseReference: "" })), null);
});

test("block external URLs, paths outside the approved folder, traversal and SVG", () => {
  const srcs = [
    "https://example.org/mark.png",
    "/public/logo.png",
    "/approved-school-logos/other-school/logo.png",
    "/approved-school-logos/example-school/../other.png",
    "/approved-school-logos/example-school/mark.svg",
    "/approved-school-logos/example-school/mark.png?key=1",
    "/approved-school-logos/example-school/mark.png/../../evil.png",
  ];
  for (const src of srcs) {
    assert.equal(resolve(license({ assets: [{ ...license().assets[0], src }] })), null, src);
  }
});

test("image requires documented asset source, approval and permitted use", () => {
  const original = license().assets[0];
  for (const changes of [
    { assetSource: "" }, { assetApprovalReference: "" },
    { permittedUses: [] }, { background: "custom" },
    { background: "custom", customBackground: "javascript:alert(1)" },
  ]) {
    assert.equal(resolve(license({ assets: [{ ...original, ...changes }] })), null);
  }
  assert.equal(resolve(license({ assets: [{ ...original, background: "custom", customBackground: "#F4F0E6" }] })).background, "custom");
});

test("historical conference timeline never requests a contemporary mark", () => {
  for (const name of [
    "app/conferences/[slug]/ConferenceTimeline.tsx",
    "app/conferences/history/SiaaMilestoneTimeline.tsx",
    "app/conferences/history/DixieMilestoneTimeline.tsx",
  ]) {
    const source = fs.readFileSync(path.join(__dirname, "..", name), "utf8");
    assert.match(source, /historical\s*\/?\s*>/);
    assert.match(source, /getConferenceSchoolAppearance\([^\n]+true\)/);
  }
});

test("conference legacy registry points to centralized approval authority", () => {
  const conf = fs.readFileSync(path.join(__dirname, "..", "lib/conferences/conferenceSchoolVisuals.ts"), "utf8");
  assert.match(conf, /approvedSchoolLogos as approvedConferenceSchoolLogos/);
  assert.match(conf, /getApprovedSchoolLogo\(schoolId, "conference"\)/);
});

test("rivalry initials are constrained to one line at desktop and phone sizes", () => {
  const component = fs.readFileSync(path.join(__dirname, "..", "components/schools/SchoolIdentityMark.tsx"), "utf8");
  const css = fs.readFileSync(path.join(__dirname, "..", "components/schools/SchoolIdentityMark.module.css"), "utf8");
  assert.match(component, /data-length=\{Math\.min\(initials\.length, 5\)\}/);
  assert.match(css, /white-space:nowrap/);
  assert.match(css, /\.rivalry \.initials\[data-length="4"\]/);
  assert.match(css, /\.rivalry \.initials\[data-length="5"\]/);
  assert.match(css, /@media\(max-width:700px\)/);
});

test("plain-text school fallbacks distinguish Army, Navy, Air Force and BYU", () => {
  const { schoolFallbackName } = moduleExports;
  assert.equal(schoolFallbackName("air-force", "United States Air Force Academy"), "AF");
  assert.equal(schoolFallbackName("army", "United States Military Academy"), "ARMY");
  assert.equal(schoolFallbackName("navy", "United States Naval Academy"), "NAVY");
  assert.equal(schoolFallbackName("brigham-young", "Brigham Young University"), "BYU");
  assert.equal(schoolFallbackName("utah", "University of Utah"), "UTAH");
  assert.equal(schoolFallbackName("duke", "Duke University"), "Duke University");
});
