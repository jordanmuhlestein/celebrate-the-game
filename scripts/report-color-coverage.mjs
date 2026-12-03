/**
 * Read-only comparison of the reviewed school-color registry with a previous
 * school color inventory. Usage:
 *   node scripts/report-color-coverage.mjs "$HOME/Downloads/CTG_school_colors_live_audit.json"
 * This script reads local files only and never connects to or modifies Supabase.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const registry = JSON.parse(readFileSync(resolve(root, 'lib/verifiedSchoolColorPalettes.json'), 'utf8'));
const holdSlugs = new Set();
// Heuristics identify strong label/value contradictions for human review only.
// These are not replacements for checking current university brand sources.
function suspiciousNameHex(name, hex) {
  if (!name || typeof hex !== 'string' || !/^#[0-9a-f]{6}$/i.test(hex)) return null;
  const rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const [red, green, blue] = rgb;
  const label = name.trim().toLowerCase();
  if (label === 'black' && Math.max(...rgb) > 65) return 'Black label with a non-dark color';
  if (label === 'white' && Math.min(...rgb) < 230) return 'White label with a non-white color';
  if (label === 'blue' && red > blue * 1.3 && red > green * 1.2) return 'Blue label with a red/orange color';
  if (label === 'red' && blue > red * 1.3) return 'Red label with a blue color';
  if (label === 'maize' && blue > red * 1.3) return 'Maize label with a blue color';
  if (label === 'gold' && blue > red * 1.3) return 'Gold label with a blue color';
  return null;
}
const filepath = process.argv[2];
if (!filepath) {
  console.error('Usage: node scripts/report-color-coverage.mjs path/to/CTG_school_colors_live_audit.json');
  process.exit(2);
}
const bytes = readFileSync(resolve(filepath));
const inputText = bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe
  ? bytes.toString('utf16le').replace(/^\ufeff/, '')
  : bytes.toString('utf8').replace(/^\ufeff/, '');
const input = JSON.parse(inputText);
if (!Array.isArray(input.schools)) throw new Error('Inventory must include schools[]');
const rows = input.schools.map(school => {
  const slug = school.slug;
  const reviewed = registry[slug]?.profile;
  const stored = school.stored;
  const first = reviewed?.first ?? stored?.first;
  const second = reviewed?.second ?? stored?.second;
  const warnings = [stored?.first, stored?.second].map((c, index) => {
    const warning = suspiciousNameHex(c?.name, c?.hex);
    return warning ? `${index ? 'second' : 'first'}: ${warning}` : null;
  }).filter(Boolean);
  const state = reviewed ? 'source-reviewed' : holdSlugs.has(slug) ? 'on-hold: invalid import' : 'unverified stored values';
  return {slug, school: school.school, state, warnings, displayed: reviewed ? {context:reviewed.context,first,second,additionalColors:reviewed.additionalColors ?? [],source:reviewed.source.href} : holdSlugs.has(slug) ? null : {first, second}, reviewNeeded:!reviewed};
});
console.log(JSON.stringify({
  inputCheckedAt: input.checkedAt,
  total: rows.length,
  reviewed: rows.filter(r=>r.state==='source-reviewed').length,
  onHold: rows.filter(r=>r.state.startsWith('on-hold')).length,
  unreviewed: rows.filter(r=>r.state==='unverified stored values').length,
  holdSlugs:[...holdSlugs],
  reviewedSlugs:rows.filter(r=>r.state==='source-reviewed').map(r=>r.slug),
  heldSchools:rows.filter(r=>r.state.startsWith('on-hold')),
  stronglySuspiciousStoredValues:rows.filter(r=>r.warnings.length).map(r=>({slug:r.slug, school:r.school, warnings:r.warnings})),
  note:'Report only; registry is a presentation overlay. Heuristic warnings require university-source review and do not mutate database records.'
},null,2));
