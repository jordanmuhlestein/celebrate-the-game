/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const ts = require('typescript');

const root = path.join(__dirname, '..');
const palettes = require('../lib/verifiedSchoolColorPalettes.json');
const schools = {
  'oklahoma-state': {
    exportName: 'oklahomaStateColorStory',
    title: 'How Stillwater Turns Orange',
    colors: ['Orange', '#FE5C00', 'Black', '#000000'],
    sections: 4,
    minimumSources: 11,
    keyPhrases: ['5,000 gallons', 'George Holter', 'Orange and Black', '1999'],
  },
  cincinnati: {
    exportName: 'cincinnatiColorStory',
    title: 'Cincinnati’s Red and Black, From Flags to Kilts',
    colors: ['UC Red', '#E00122', 'UC Black', '#000000'],
    sections: 5,
    minimumSources: 8,
    keyPhrases: ['1892', 'Joseph Baer Strauss', 'tartan', '2015'],
  },
  ucf: {
    exportName: 'ucfColorStory',
    title: 'The Winged Horse and the Orange Astronaut',
    colors: ['Black', '#000000', 'Bold Gold', '#EDB80D'],
    sections: 4,
    minimumSources: 13,
    keyPhrases: ['Van Meter', 'Citronaut', 'Pegasus', 'Spirit Splash', 'Bold Gold'],
  },
  'west-virginia': {
    exportName: 'westVirginiaColorStory',
    title: 'How West Virginia’s Colors Traveled From Campus to the Capitol',
    colors: ['Gold', '#EEAA00', 'Blue', '#002855'],
    sections: 4,
    minimumSources: 15,
    keyPhrases: ['March 1963', 'Flying WV', 'Hail, West Virginia!', 'Mountaineer Week'],
  },
};

function property(object, name) {
  assert.ok(ts.isObjectLiteralExpression(object), `Expected object containing ${name}`);
  const item = object.properties.find((p) => ts.isPropertyAssignment(p) && p.name.getText().replace(/["']/g, '') === name);
  assert.ok(item, `Missing property: ${name}`);
  return item.initializer;
}
function textValue(node) {
  assert.ok(ts.isStringLiteralLike(node), `Expected literal string, got ${ts.SyntaxKind[node.kind]}`);
  return node.text;
}
function arrayElements(node) {
  assert.ok(ts.isArrayLiteralExpression(node), 'Expected array');
  return node.elements;
}
function readStory(slug, exportName) {
  const filename = path.join(root, 'lib', 'colorStories', `${slug}.tsx`);
  const source = fs.readFileSync(filename, 'utf8');
  const syntax = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  assert.equal(syntax.parseDiagnostics.length, 0, `Malformed TSX: ${slug}`);
  let story;
  for (const statement of syntax.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const item of statement.declarationList.declarations) {
      if (item.name.getText(syntax) === exportName) story = item.initializer;
    }
  }
  assert.ok(story, `Missing exported story ${exportName}`);
  return { story, source, syntax };
}
function traverse(node, callback) {
  callback(node);
  ts.forEachChild(node, (child) => traverse(child, callback));
}
for (const [slug, expected] of Object.entries(schools)) {
  test(`${slug}: article, teaser, milestones, unique sections and sourced modern palette`, () => {
    const { story, source } = readStory(slug, expected.exportName);
    assert.equal(textValue(property(story, 'schoolSlug')), slug);
    assert.equal(textValue(property(story, 'title')), expected.title);
    assert.ok(textValue(property(story, 'deck')).length > 75);
    const teaser = property(story, 'profileTeaser');
    assert.equal(textValue(property(teaser, 'href')), `/schools/${slug}/colors`);
    assert.ok(textValue(property(teaser, 'introduction')).length > 130);
    assert.ok(textValue(property(teaser, 'linkText')).length > 18);
    assert.equal(arrayElements(property(story, 'milestones')).length, 4);
    const sections = arrayElements(property(story, 'sections'));
    assert.equal(sections.length, expected.sections);
    const ids = new Set();
    let paragraphs = 0;
    for (const section of sections) {
      const id = textValue(property(section, 'id'));
      assert.ok(!ids.has(id), `Repeated ID ${id}`);
      ids.add(id);
      assert.ok(textValue(property(section, 'title')).length > 10);
      assert.ok(textValue(property(section, 'marker')).length > 5);
      paragraphs += arrayElements(property(section, 'paragraphs')).length;
    }
    assert.ok(paragraphs >= 9, `${slug}: story prose seems incomplete`);
    for (const phrase of expected.keyPhrases) assert.ok(source.includes(phrase), `${slug}: missing researched detail ${phrase}`);
    const pal = palettes[slug]?.profile;
    assert.ok(pal, `${slug}: missing reviewed palette`);
    assert.deepEqual([pal.first.name, pal.first.hex, pal.second.name, pal.second.hex], expected.colors);
    assert.equal(pal.source.checkedOn, '2026-11-28');
    assert.match(pal.source.href, /^https:\/\//);
    assert.ok(pal.context.length > 25);
    assert.ok(pal.explanation.length > 130);
    assert.doesNotMatch(source, /<(?:img|Image)\b/i, 'Third-party art not cleared for reproduction');
  });
  test(`${slug}: every inline article link is listed in sources and no duplicates`, () => {
    const { story } = readStory(slug, expected.exportName);
    const sources = arrayElements(property(story, 'sources'));
    assert.ok(sources.length >= expected.minimumSources);
    const urls = new Set();
    for (const item of sources) {
      const url = textValue(property(item, 'href'));
      assert.match(url, /^https:\/\//);
      assert.ok(!urls.has(url), `Duplicate source ${url}`);
      urls.add(url);
      assert.ok(textValue(property(item, 'title')).length > 8);
      assert.ok(textValue(property(item, 'publisher')).length > 8);
    }
    const cited = [];
    traverse(property(story, 'sections'), (node) => {
      if (ts.isJsxAttribute(node) && node.name.getText() === 'href') {
        const value = node.initializer?.expression;
        if (value && ts.isStringLiteralLike(value)) cited.push(value.text);
      }
    });
    assert.ok(cited.length >= 12, `${slug}: not enough research citations in prose`);
    for (const url of cited) assert.ok(urls.has(url), `${slug}: inline citation absent from source list: ${url}`);
  });
}

test('all sixteen Big 12 histories are active without replacing older school stories', () => {
  const registry = fs.readFileSync(path.join(root, 'lib', 'schoolColorStories.tsx'), 'utf8');
  const existing = [
    'byuColorStory', 'arizonaStateColorStory', 'arizonaColorStory', 'utahColorStory',
    'coloradoColorStory', 'kansasColorStory', 'kansasStateColorStory', 'iowaStateColorStory',
    'baylorColorStory', 'tcuColorStory', 'texasTechColorStory', 'houstonColorStory',
  ];
  for (const entry of existing) assert.ok(registry.includes(`[${entry}.schoolSlug]: ${entry}`), `Prior story missing: ${entry}`);
  for (const [slug, data] of Object.entries(schools)) {
    assert.ok(registry.includes(`from "./colorStories/${slug}"`), `Import missing ${slug}`);
    assert.ok(registry.includes(`[${data.exportName}.schoolSlug]: ${data.exportName}`), `Registry missing ${slug}`);
  }
  const allSlugs = [
    'brigham-young', 'arizona-state', 'arizona', 'utah', 'colorado', 'kansas', 'kansas-state', 'iowa-state',
    'baylor', 'tcu', 'texas-tech', 'houston', 'oklahoma-state', 'cincinnati', 'ucf', 'west-virginia',
  ];
  assert.equal(new Set(allSlugs).size, 16);
  assert.ok(Object.keys(palettes).length >= 40, 'All reviewed 2026 palettes must remain registered');
  for (const slug of allSlugs) assert.ok(palettes[slug]?.profile?.source?.href, `No university source for ${slug}`);
  assert.match(palettes['oklahoma-state'].profile.explanation, /RGB row/);
  assert.match(palettes.cincinnati.profile.explanation, /Bearcats Black #333333/);
  assert.match(palettes.ucf.profile.explanation, /Canaveral Blue/);
  assert.match(palettes['west-virginia'].profile.explanation, /#EAAA00/);
});
