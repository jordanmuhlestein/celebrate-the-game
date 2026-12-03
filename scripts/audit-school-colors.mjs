/**
 * Read-only school-color inventory. Run locally with:
 *   node scripts/audit-school-colors.mjs > "$HOME/Downloads/CTG_school_colors_audit.json"
 *
 * This script never writes to Supabase and never prints credentials. It uses
 * the same public read-only credentials as the Next.js app, if available.
 * Without them, it still validates the source-reviewed registry offline.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
import { createRequire } from "node:module";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const registry = JSON.parse(readFileSync(resolve(projectRoot, "lib/verifiedSchoolColorPalettes.json"), "utf8"));
const hexPattern = /^#(?:[\da-fA-F]{3}|[\da-fA-F]{6})$/;

function normalizeHex(value) {
  return typeof value === "string" && hexPattern.test(value.trim())
    ? value.trim().toUpperCase()
    : null;
}
function parseStoredNames(raw) {
  if (typeof raw !== "string") return null;
  const parts = raw.trim().split(/\s+(?:and|&)\s+/i);
  return parts.length === 2 && parts.every((part) => part.trim() && !/[,;/]/.test(part))
    ? parts.map((part) => part.trim())
    : null;
}
function selection(entry) {
  return {context: entry.context, colors: [entry.first, entry.second, ...(entry.additionalColors ?? [])], explanation: entry.explanation, source: entry.source};
}
function checkRegistry() {
  const problems = [];
  for (const [slug, entry] of Object.entries(registry)) {
    for (const [context, palette] of Object.entries(entry)) {
      if (!palette || typeof palette !== "object") {problems.push(`${slug}/${context}: invalid palette`); continue;}
      for (const side of ["first", "second"]) {
        if (!palette[side]?.name || !normalizeHex(palette[side]?.hex)) problems.push(`${slug}/${context}/${side}: missing name or valid hex`);
      }
      for (const [index, color] of (palette.additionalColors ?? []).entries()) {
        if (!color?.name || !normalizeHex(color?.hex)) problems.push(`${slug}/${context}/additionalColors/${index}: missing name or valid hex`);
      }
      if (!palette.source?.href?.startsWith("https://") || !palette.source?.title || !/^\d{4}-\d\d-\d\d$/.test(palette.source?.checkedOn ?? "")) {
        problems.push(`${slug}/${context}: incomplete or missing source`);
      }
    }
  }
  return problems;
}

const problems = checkRegistry();
if (problems.length) {
  console.error(`Registry validation failed: ${problems.join("; ")}`);
  process.exit(1);
}

let schools = null;
let databaseMessage = "not available; run on the local development machine with its normal read-only Supabase access";
if (!process.argv.includes("--offline")) {
  try {
    const { loadEnvConfig } = require("@next/env");
    loadEnvConfig(projectRoot);
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (url && key) {
      const { createClient } = require("@supabase/supabase-js");
      const client = createClient(url, key);
      schools = [];
      let start = 0;
      const pageSize = 250;
      while (true) {
        const { data, error } = await client
          .from("schools")
          .select("SchoolSlug,SchoolName,SchoolColors,PrimaryColor,SecondaryColor")
          .order("SchoolName")
          .range(start, start + pageSize - 1);
        if (error) throw new Error(`Supabase read error: ${error.message}`);
        schools.push(...(data ?? []));
        if (!data || data.length < pageSize) break;
        start += pageSize;
      }
      databaseMessage = "read-only Supabase school records";
    }
  } catch (error) {
    schools = null;
    databaseMessage = `could not read school records: ${error instanceof Error ? error.message : String(error)}`;
  }
}

const rows = (schools ?? []).map((school) => {
  const slug = school.SchoolSlug;
  const entry = registry[slug];
  const dbNames = parseStoredNames(school.SchoolColors);
  const stored = {
    label: school.SchoolColors,
    first: {name: dbNames?.[0] ?? null, hex: school.PrimaryColor},
    second: {name: dbNames?.[1] ?? null, hex: school.SecondaryColor},
  };
  const differences = [];
  if (!normalizeHex(school.PrimaryColor)) differences.push("Stored primary value missing/invalid");
  if (!normalizeHex(school.SecondaryColor)) differences.push("Stored secondary value missing/invalid");
  if (!dbNames) differences.push("Stored color names missing/ambiguous");
  if (entry) {
    for (const [pos, key, index] of [["first", "PrimaryColor", 0], ["second", "SecondaryColor", 1]]) {
      if (normalizeHex(school[key]) !== normalizeHex(entry.profile[pos].hex)) differences.push(`Profile ${pos} hex differs from stored ${key}`);
      if (dbNames?.[index]?.toLowerCase() !== entry.profile[pos].name.toLowerCase()) differences.push(`Profile ${pos} name differs from SchoolColors`);
    }
  } else {
    differences.push("No university-source-verified registry entry");
  }
  return {
    school: school.SchoolName,
    slug,
    stored,
    profile: entry ? selection(entry.profile) : {context: "site record; unverified", colors: [stored.first, stored.second], source: null},
    story: entry ? selection(entry.story ?? entry.profile) : null,
    profileStoryContextDiffers: Boolean(entry?.story && (
      entry.story.first.hex !== entry.profile.first.hex ||
      entry.story.second.hex !== entry.profile.second.hex
    )),
    status: entry ? (differences.length ? "reviewed-palette-differs-from-stored-record" : "verified-match") : "needs-source-research",
    differences,
  };
});

const output = {
  checkedAt: new Date().toISOString(),
  repository: "celebrate-the-game",
  scope: "Color values and names; no historic color codes are inferred",
  sourcesInCode: {
    schoolProfileAndStory: "Source-reviewed registry for all 138 roster schools; unregistered future additions fall back to stored school record",
    navbar: "The school's profile selection on both the profile and article",
    otherSchoolCardsAndExperiences: "Shared profile-palette resolver is used on school directory cards, conference member cards and experience-page color surfaces",
  },
  liveData: databaseMessage,
  reviewedPalettes: Object.fromEntries(Object.entries(registry).map(([slug, entry]) => [slug, {profile: selection(entry.profile), story: selection(entry.story ?? entry.profile)}])),
  schoolCount: schools?.length ?? null,
  sourceVerifiedSchoolCount: schools ? rows.filter((r) => registry[r.slug]).length : Object.keys(registry).length,
  needsSourceResearchCount: schools ? rows.filter((r) => !registry[r.slug]).length : null,
  schools: rows,
  note: "Two-swatch selections are not claims of exactly two official school colors. The source-reviewed registry covers all 138 roster slugs. Army West Point uses the founder-approved U.S. Team Colors secondary athletics palette, labeled nonofficial; the Army enterprise gold is excluded from sports colors. Other source-context distinctions remain documented per school.",
};
console.log(JSON.stringify(output, null, 2));
if (!schools) console.error(`Live audit incomplete: ${databaseMessage}`);
