/* eslint-disable @typescript-eslint/no-require-imports */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'lib/schoolDirectory.ts'), 'utf8');
const transpiled = ts.transpileModule(src, {
  fileName: 'schoolDirectory.ts',
  reportDiagnostics: true,
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, strict: true },
});
assert.equal(transpiled.diagnostics?.filter((item) => item.category === ts.DiagnosticCategory.Error).length ?? 0, 0);
const mod = new Module(path.join(root, 'lib/schoolDirectory.ts'), module);
mod.paths = Module._nodeModulePaths(path.join(root, 'lib'));
mod._compile(transpiled.outputText, path.join(root, 'lib/schoolDirectory.ts'));
const { getSchoolConferences, getSchoolInitials, getConferenceOptions, filterDirectorySchools } = mod.exports;

const big12 = { ConferenceAbbreviation: 'Big 12', ConferenceName: 'Big 12 Conference', ConferencePrimaryColor: '#C8102E', ConferenceSecondaryColor: '#FFFFFF' };
const mw = { ConferenceAbbreviation: 'MW', ConferenceName: 'Mountain West', ConferencePrimaryColor: '#002E5D', ConferenceSecondaryColor: '#FFFFFF' };
const schools = [
  { SchoolID: 1, SchoolName: 'Arizona State University', SchoolSlug: 'arizona-state', Nickname: 'Sun Devils', City: 'Tempe', State: 'AZ', FoundingYear: 1885, PrimaryColor: '#8C1D40', SecondaryColor: '#FFC627', conferences: big12, school_aliases: [{ alias: 'ASU', alias_type: 'acronym' }] },
  { SchoolID: 2, SchoolName: 'Air Force Academy', SchoolSlug: 'air-force', Nickname: 'Falcons', City: 'Colorado Springs', State: 'CO', FoundingYear: 1954, PrimaryColor: '#003087', SecondaryColor: '#FFFFFF', conferences: [mw], school_aliases: [] },
  { SchoolID: 3, SchoolName: 'Independent College', SchoolSlug: 'independent', Nickname: null, City: null, State: null, FoundingYear: null, PrimaryColor: null, SecondaryColor: null, conferences: null, school_aliases: [] },
];

test('many-to-one joins are accepted as both objects and arrays', () => {
  assert.deepEqual(getSchoolConferences(schools[0]), [big12]);
  assert.deepEqual(getSchoolConferences(schools[1]), [mw]);
  assert.deepEqual(getSchoolConferences(schools[2]), []);
});
test('conference filter options include nested object and array relationships', () => {
  assert.deepEqual(getConferenceOptions(schools), [['Big 12', 'Big 12 Conference'], ['MW', 'Mountain West']]);
});
test('school search matches names and nicknames without case sensitivity', () => {
  assert.equal(filterDirectorySchools(schools, 'ARIZONA', '').length, 1);
  assert.equal(filterDirectorySchools(schools, 'sun devil', '')[0].SchoolSlug, 'arizona-state');
});
test('school search matches aliases, city and state', () => {
  assert.equal(filterDirectorySchools(schools, '  asu ', '')[0].SchoolSlug, 'arizona-state');
  assert.equal(filterDirectorySchools(schools, 'colorado springs', '')[0].SchoolSlug, 'air-force');
  assert.equal(filterDirectorySchools(schools, 'AZ', '')[0].SchoolSlug, 'arizona-state');
});
test('school search matches conference full name and abbreviation', () => {
  assert.equal(filterDirectorySchools(schools, 'mountain west', '')[0].SchoolSlug, 'air-force');
  assert.equal(filterDirectorySchools(schools, 'Big 12', '')[0].SchoolSlug, 'arizona-state');
});
test('conference filter combines with search and handles missing relation', () => {
  assert.deepEqual(filterDirectorySchools(schools, '', 'MW').map((s) => s.SchoolSlug), ['air-force']);
  assert.equal(filterDirectorySchools(schools, 'Tempe', 'MW').length, 0);
  assert.equal(filterDirectorySchools(schools, '', 'Big 12').length, 1);
});
test('football classification combines with conference and school search', () => {
  const classified = [
    { ...schools[0], footballClassification: 'fbs' },
    { ...schools[1], footballClassification: 'fcs' },
    { ...schools[2], footballClassification: 'none' },
    { ...schools[2], SchoolSlug: 'classification-pending' },
  ];
  assert.deepEqual(filterDirectorySchools(classified, '', '', 'fbs').map((school) => school.SchoolSlug), ['arizona-state']);
  assert.deepEqual(filterDirectorySchools(classified, 'Colorado', 'MW', 'fcs').map((school) => school.SchoolSlug), ['air-force']);
  assert.deepEqual(filterDirectorySchools(classified, '', '', 'none').map((school) => school.SchoolSlug), ['independent']);
  assert.equal(filterDirectorySchools(classified, 'Arizona', 'Big 12', 'fcs').length, 0);
  assert.deepEqual(filterDirectorySchools(classified, '', ''), classified);
});

test('clearing filters restores the full original list and order', () => {
  assert.deepEqual(filterDirectorySchools(schools, '', ''), schools);
});
test('decorative initials do not imply an official team logo', () => {
  assert.equal(getSchoolInitials('Arizona State University'), 'AS');
  assert.equal(getSchoolInitials('University of Central Florida'), 'UC');
});
test('both directory pages retain the existing paths and backend access', () => {
  const school = fs.readFileSync(path.join(root, 'app/schools/page.tsx'), 'utf8');
  const conferences = fs.readFileSync(path.join(root, 'app/conferences/page.tsx'), 'utf8');
  assert.match(school, /\.from\("schools"\)/);
  assert.match(school, /school_aliases/);
  assert.match(conferences, /\.from\("conferences"\)/);
  assert.match(conferences, /\.from\("schools"\)/);
});
test('contrast-safe badges, visible labels, keyboard styles and responsive grids', () => {
  const schools = fs.readFileSync(path.join(root, 'app/schools/SchoolsDirectory.tsx'), 'utf8');
  const conferences = fs.readFileSync(path.join(root, 'app/conferences/ConferencesDirectory.tsx'), 'utf8');
  // The original directory's contrast helper now belongs to the shared
  // initials panel, not each individual directory card.
  const identity = fs.readFileSync(path.join(root, 'components/schools/SchoolIdentityMark.tsx'), 'utf8');
  assert.match(schools, /<SchoolIdentityMark/);
  assert.match(identity, /readableTextOn\(primaryColor\)/);
  assert.match(conferences, /readableTextOn\(first\)/);
  assert.match(schools, /htmlFor="school-directory-search"/);
  assert.match(schools, /htmlFor="school-conference-filter"/);
  for (const filename of ['app/schools/SchoolsDirectory.module.css', 'app/conferences/ConferencesDirectory.module.css']) {
    const css = fs.readFileSync(path.join(root, filename), 'utf8');
    assert.match(css, /focus-visible/);
    assert.match(css, /@media \(max-width:/);
  }
});


test('all expansion schools are searchable and classified in the production catalog', () => {
  const filename = path.join(root, 'lib/division-i/catalog.ts');
  const catalog = new Module(filename, module);
  catalog.filename = filename;
  catalog.paths = Module._nodeModulePaths(path.dirname(filename));
  catalog._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  }).outputText, filename);
  const { getExpansionSchools, expansionDirectorySchool } = catalog.exports;
  const expansion = getExpansionSchools();
  assert.equal(expansion.length, 222);
  assert.ok(expansion.every((school) => school.profile));
  const directory = expansion.map(expansionDirectorySchool);
  assert.equal(filterDirectorySchools(directory, '', '', 'fcs').length, 124);
  assert.equal(filterDirectorySchools(directory, '', '', 'none').length, 98);
  assert.equal(filterDirectorySchools(directory, '', '', 'fbs').length, 0);
  for (const school of directory) {
    const conference = school.conferences.ConferenceAbbreviation;
    const filtered = filterDirectorySchools(directory, school.SchoolName, conference, school.footballClassification);
    assert.ok(filtered.some((result) => result.SchoolSlug === school.SchoolSlug), school.SchoolSlug);
  }
});
