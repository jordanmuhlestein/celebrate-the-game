/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const ts = require('typescript');
const root = path.join(__dirname, '..');
const loadCache = new Map();
function load(name) {
  if (loadCache.has(name)) return loadCache.get(name);
  const source = fs.readFileSync(path.join(root, 'lib', name), 'utf8');
  const compiled = ts.transpileModule(source, {compilerOptions:{module: ts.ModuleKind.CommonJS,target: ts.ScriptTarget.ES2022,esModuleInterop:true}});
  const target = {exports:{}};
  const ownRequire = (request) => request.endsWith('.json')
    ? require(path.join(root, 'lib', request))
    : request.startsWith('./') ? load(`${request.slice(2)}.ts`) : (()=>{throw new Error(`unexpected import ${request}`)})();
  new Function('module', 'exports', 'require', compiled.outputText)(target,target.exports,ownRequire);
  loadCache.set(name,target.exports);
  return target.exports;
}
const {getSchoolColorPresentation,COLOR_REVIEW_HOLDS} = load('schoolColorPresentation.ts');
const {getSchoolCardTheme,contrastRatio,readableTextOn} = load('schoolCardTheme.ts');
const registry = require('../lib/verifiedSchoolColorPalettes.json');
const originalErrors = {
  'appalachian-state':['Black','#010101','App State Gold','#FFCC00'],
  'kennesaw-state':['Black','#0B1315','KSU Gold','#FDBB30'],
  liberty:['Liberty Red','#B72025','Liberty Navy','#0A254E'],
  'louisiana-tech':['Tech Red','#CB333B','Tech Blue','#003087'],
  florida:['Core Orange','#FA4616','Core Blue','#0021A5'],
  illinois:['Illini Orange','#FF5F05','Illini Blue','#13294B'],
  kansas:['Crimson','#E8000D','Kansas Blue','#0051BA'],
  michigan:['Michigan Maize','#FFCB05','Michigan Blue','#00274C'],
  'nevada-reno':['Nevada Silver','#D8E1E9','Nevada Blue','#143460'],
  utep:['UTEP Orange','#FF8200','UTEP Blue','#041E42'],
  utsa:['UT San Antonio Orange','#F15A22','Midnight','#032044'],
  'georgia-southern':['GS Navy','#001344','White','#FFFFFF'],
  ohio:['Cutler Green','#00694E','Cupola White','#FFFFFF'],
  tulane:['Athletics Green','#006747','Athletics Blue','#418FDE'],
  louisiana:['Vermilion Red','#CE181E','White','#FFFFFF'],
  'nevada---las-vegas':['UNLV Scarlet','#B10202','UNLV Gray','#666666'],
  'new-mexico':['Cherry','#BA0C2F','Silver','#A7A8AA'],
  charlotte:['Charlotte Green','#005035','Quartz White','#FFFFFF'],
  'utah-state':['Aggie Blue','#0F2439','Fighting White','#FFFFFF'],
  'washington-state':['Crimson','#A60F2D','Gray','#4D4D4D'],
  rutgers:['Rutgers Red','#CC0033','White','#FFFFFF'],
  syracuse:['Syracuse Orange','#F76900','Syracuse Blue','#000E54'],
  maryland:['Maryland Red','#E21833','Maryland Gold','#FFD200'],
  miami:['Miami Orange','#F47321','Miami Green','#005030'],
  'south-alabama':['USA Red','#BF0D3E','USA Blue','#00205B'],
};
const badRecord = {PrimaryColor:'#FFCC00',SecondaryColor:'#000000',SchoolColors:'Black and Gold'};

test('previously sourced profiles replace bad or ambiguous data with reviewed names and exact values',()=>{
  assert.equal(Object.keys(originalErrors).length,25);
  assert.ok(Object.keys(registry).length >= 36, "Previous reviewed palette coverage must remain");
  for (const [slug,expected] of Object.entries(originalErrors)) {
    const {profile,story} = getSchoolColorPresentation(slug,badRecord);
    assert.deepEqual([profile.first.name,profile.first.hex,profile.second.name,profile.second.hex], expected, slug);
    assert.equal(story.first.hex,profile.first.hex,slug);
    assert.equal(profile.verification,'institutional-source',slug);
    assert.ok(profile.source?.href.startsWith('https://'),slug);
    assert.ok(/^2026-\d\d-\d\d$/.test(profile.source?.checkedOn),slug);
  }
});

test('sourced Utah athletic colors and BYU/ASU/Arizona profile colors remain accurate',()=>{
  const az = getSchoolColorPresentation('arizona',{PrimaryColor:'#CC0033',SecondaryColor:'#003366',SchoolColors:'Red and Blue'});
  assert.deepEqual([az.profile.first.hex,az.profile.second.hex],['#AB0520','#0C234B']);
  const utah = getSchoolColorPresentation('utah',{PrimaryColor:'#CC0000',SecondaryColor:'#000000',SchoolColors:'Crimson and Black'});
  assert.deepEqual([utah.profile.first.hex,utah.profile.second.hex],['#BE0000','#FFFFFF']);
  assert.deepEqual([utah.story.first.hex,utah.story.second.hex],['#BE0000','#FFFFFF']);
});

test('Army uses the founder-approved secondary athletics palette with provenance disclosed',()=>{
  assert.deepEqual([...COLOR_REVIEW_HOLDS],[]);
  const colors = getSchoolColorPresentation('army',badRecord);
  assert.deepEqual([colors.profile.first.name,colors.profile.first.hex,colors.profile.second.name,colors.profile.second.hex],['Army Black','#000000','Army Gold','#D4BF91']);
  assert.deepEqual(colors.profile.additionalColors,[{name:'Army Gray',hex:'#B2B4B3'}]);
  assert.match(colors.profile.explanation,/nonofficial secondary source/i);
  assert.equal(colors.profile.verification,'founder-approved-secondary-source');
  assert.equal(colors.profile.source?.href,'https://usteamcolors.com/army-west-point-colors/');
  assert.equal(colors.profile.source?.label,'Secondary reference (not official)');
});

test('any future explicitly held palette stays withheld rather than misrepresented',()=>{
  for (const slug of COLOR_REVIEW_HOLDS) {
    const colors = getSchoolColorPresentation(slug,badRecord);
    assert.equal(colors.profile.first.hex,null,slug);
    assert.equal(colors.profile.second.hex,null,slug);
    assert.match(colors.profile.explanation,/withheld/,slug);
    assert.equal(colors.profile.verification,'site-record-unverified',slug);
  }
});

test('Troy uses the explicit university HEX color guide instead of pending fallback',()=>{
  const colors = getSchoolColorPresentation('troy',badRecord);
  assert.deepEqual([colors.profile.first.name, colors.profile.first.hex, colors.profile.second.name, colors.profile.second.hex],['TROY Cardinal','#910039','Black','#000000']);
  assert.equal(colors.profile.verification,'institutional-source');
  assert.equal(colors.profile.source?.href,'https://www.troy.edu/about-us/offices-departments/office-marketing-communication/all-ways-real-always-troy.html');
  assert.ok(!COLOR_REVIEW_HOLDS.includes('troy'));
});

test('other unreviewed schools retain values without claims of source verification',()=>{
  const colors = getSchoolColorPresentation('unreviewed-school',{PrimaryColor:'#ABC',SecondaryColor:'#123456',SchoolColors:'Cobalt and Cream'});
  assert.deepEqual([colors.profile.first.name,colors.profile.first.hex,colors.profile.second.name,colors.profile.second.hex],['Cobalt','#ABC','Cream','#123456']);
  assert.equal(colors.profile.source,null);
  assert.equal(colors.profile.verification,'site-record-unverified');
});

test('school card background and text have at least 4.5:1 contrast for every reviewed palette',()=>{
  for(const [slug,record] of Object.entries(registry)) {
    const theme = getSchoolCardTheme(slug,badRecord);
    assert.ok(contrastRatio(theme.backgroundColor,theme.color) >= 4.5, `${slug} contrast`);
    assert.equal(theme.backgroundColor,record.profile.first.hex,slug);
    assert.match(theme.borderBottom,/5px solid #[0-9A-Fa-f]{6}/,slug);
  }
  for (const fallback of ['#FFFFFF','#000000','#FFCC00','#F76900','#BBB','#123ABC']) {
    assert.ok(contrastRatio(fallback,readableTextOn(fallback)) >= 4.5,fallback);
  }
});

test('source links, context and explanatory information exist in every reviewed entry',()=>{
  for (const [slug,contexts] of Object.entries(registry)) {
    for (const [kind,palette] of Object.entries(contexts)) {
      assert.ok(palette.context?.length > 10,`${slug}/${kind}`);
      assert.ok(palette.explanation?.length > 30,`${slug}/${kind}`);
      assert.ok(palette.source?.title?.length > 5,`${slug}/${kind}`);
      assert.ok(palette.source?.href?.startsWith('https://'),`${slug}/${kind}`);
      assert.ok(/^#[0-9A-Fa-f]{6}$/.test(palette.first.hex),`${slug}/${kind}`);
      assert.ok(/^#[0-9A-Fa-f]{6}$/.test(palette.second.hex),`${slug}/${kind}`);
    }
  }
});

test('Tulsa 2026 official athletic blue and flat gold clear the color hold', () => {
  const colors = getSchoolColorPresentation('tulsa', {PrimaryColor:'#D0B787',SecondaryColor:'#003595',SchoolColors:'Gold and Blue'});
  assert.deepEqual([colors.profile.first.hex, colors.profile.second.hex],['#003595','#D0B787']);
  assert.equal(colors.profile.verification, 'institutional-source');
  assert.match(colors.profile.source.href, /Tulsa_StyleGuide_26\.pdf/);
  assert.ok(!COLOR_REVIEW_HOLDS.includes('tulsa'));
});
