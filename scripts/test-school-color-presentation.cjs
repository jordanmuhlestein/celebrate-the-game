/* eslint-disable @typescript-eslint/no-require-imports */
/* Dependency-free project test runner (uses the existing TypeScript dev dependency). */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const ts = require('typescript');
const root = path.join(__dirname, '..');
const loaded = new Map();

function loadTs(name) {
  if (loaded.has(name)) return loaded.get(name);
  const filename = path.join(root, 'lib', name);
  const source = fs.readFileSync(filename, 'utf8');
  const result = ts.transpileModule(source, { compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true}});
  const target = {exports: {}};
  const localRequire = (requested) => {
    if (requested.endsWith('.json')) return require(path.join(root, 'lib', requested));
    if (requested.startsWith('./')) return loadTs(`${requested.slice(2)}.ts`);
    throw new Error(`Unexpected module: ${requested}`);
  };
  new Function('module', 'exports', 'require', result.outputText)(target, target.exports, localRequire);
  loaded.set(name, target.exports);
  return target.exports;
}

const { getSchoolColorPresentation, validColorHex } = loadTs('schoolColorPresentation.ts');
const data = {PrimaryColor: '#CC0033', SecondaryColor: '#003366', SchoolColors: 'Red and Blue'};

test('Arizona profile and history both use verified institutional values, not stale data', () => {
  const colors = getSchoolColorPresentation('arizona', data);
  assert.deepEqual([colors.profile.first.name, colors.profile.first.hex, colors.profile.second.name, colors.profile.second.hex],
    ['Arizona Red', '#AB0520', 'Arizona Blue', '#0C234B']);
  assert.equal(colors.story.first.hex, colors.profile.first.hex);
  assert.equal(colors.story.second.hex, colors.profile.second.hex);
  assert.ok(colors.profile.source.href.startsWith('https://marcom.arizona.edu/'));
});

test('Utah profile and history deliberately use different, both sourced, contexts', () => {
  const colors = getSchoolColorPresentation('utah', {PrimaryColor:'#CC0000',SecondaryColor:'#000000',SchoolColors:'Crimson and Black'});
  assert.deepEqual([colors.profile.first.name,colors.profile.first.hex, colors.profile.second.name,colors.profile.second.hex],
    ['Utah Red','#BE0000','Black','#000000']);
  assert.deepEqual([colors.story.first.name,colors.story.first.hex,colors.story.second.name,colors.story.second.hex],
    ['Utah Red','#BE0000','White','#FFFFFF']);
  assert.match(colors.profile.explanation,/history.*red.and.white/i);
  assert.match(colors.story.explanation,/Black is another core university color/);
  assert.equal(colors.profile.source.href, colors.story.source.href);
});

test('BYU and ASU keep their reviewed primary showcase pairings', () => {
  const expected = {'brigham-young':['#002E5D','#FFFFFF'],'arizona-state':['#8C1D40','#FFC627']};
  for (const [slug, pair] of Object.entries(expected)) {
    const colors = getSchoolColorPresentation(slug, {});
    assert.deepEqual([colors.profile.first.hex,colors.profile.second.hex],pair);
    assert.equal(colors.profile.verification,'institutional-source');
    assert.ok(colors.profile.source.href.startsWith('https://'));
  }
});

test('All other schools preserve their stored data but are explicitly unverified', () => {
  const colors = getSchoolColorPresentation('unreviewed-school', {PrimaryColor:'#123abc',SecondaryColor:'#FFF',SchoolColors:'Royal Purple and White'});
  assert.equal(colors.profile.first.hex, '#123ABC');
  assert.equal(colors.profile.second.hex, '#FFF');
  assert.equal(colors.profile.first.name, 'Royal Purple');
  assert.equal(colors.profile.verification, 'site-record-unverified');
  assert.equal(colors.profile.source, null);
  assert.equal(colors.story.profile, undefined);
});

test('Invalid stored values do not get injected into CSS and names are never guessed', () => {
  const colors = getSchoolColorPresentation('no-source', {PrimaryColor:'linear-gradient(red,blue)',SecondaryColor:'#123456',SchoolColors:'not reliably parsed'});
  assert.equal(colors.profile.first.hex, null);
  assert.equal(colors.profile.first.name, 'Value not available');
  assert.equal(colors.profile.second.name, 'Name not verified');
  assert.equal(validColorHex('#ABCDEF'), '#ABCDEF');
  assert.equal(validColorHex('rgb(0,0,0)'), null);
});
