/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const ts = require('typescript');

const root = path.join(__dirname, '..');
const palettes = require('../lib/verifiedSchoolColorPalettes.json');
const specs = {
  baylor: { exportName: 'baylorColorStory', title: 'When Baylor’s Gold Became a Wave', colors: ['Baylor Green', '#154734', 'University Gold', '#FFB81C'], minimumSources: 9 },
  tcu: { exportName: 'tcuColorStory', title: 'The Purple and White TCU Carried to Fort Worth', colors: ['Horned Frog Purple', '#4D1979', 'Horned Frog White', '#FFFFFF'], minimumSources: 9 },
  'texas-tech': { exportName: 'texasTechColorStory', title: 'How Texas Tech Dressed Lubbock in Scarlet', colors: ['Scarlet', '#E90802', 'Black', '#000000'], minimumSources: 12 },
  houston: { exportName: 'houstonColorStory', title: 'The Red Houston Wears on Fridays', colors: ['Red', '#C8102E', 'White', '#FFFFFF'], minimumSources: 13 },
};

function property(node, name) {
  assert.ok(ts.isObjectLiteralExpression(node), `Expected an object with property ${name}`);
  const member = node.properties.find((p) => ts.isPropertyAssignment(p) && p.name.getText().replace(/["']/g, '') === name);
  assert.ok(member, `Missing ${name}`);
  return member.initializer;
}
function text(node) {
  assert.ok(ts.isStringLiteralLike(node), `Expected string, got ${ts.SyntaxKind[node.kind]}`);
  return node.text;
}
function elements(node) {
  assert.ok(ts.isArrayLiteralExpression(node), 'Expected array');
  return node.elements;
}
function readStory(slug, exportName) {
  const file = path.join(root, 'lib', 'colorStories', `${slug}.tsx`);
  const source = fs.readFileSync(file, 'utf8');
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  assert.equal(ast.parseDiagnostics.length, 0, `Syntax errors in ${slug}`);
  let story;
  for (const statement of ast.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (declaration.name.getText(ast) === exportName) story = declaration.initializer;
    }
  }
  assert.ok(story, `Missing ${exportName}`);
  return { story, ast, source };
}

for (const [slug, expected] of Object.entries(specs)) {
  test(`${slug}: complete story, teaser, four milestones, five chapters and approved palette`, () => {
    const { story, source } = readStory(slug, expected.exportName);
    assert.equal(text(property(story, 'schoolSlug')), slug);
    assert.equal(text(property(story, 'title')), expected.title);
    assert.ok(text(property(story, 'deck')).length > 65);
    const teaser = property(story, 'profileTeaser');
    assert.equal(text(property(teaser, 'href')), `/schools/${slug}/colors`);
    assert.ok(text(property(teaser, 'introduction')).length > 130);
    assert.equal(elements(property(story, 'milestones')).length, 4);
    const sections = elements(property(story, 'sections'));
    assert.equal(sections.length, 5);
    const ids = new Set();
    for (const section of sections) {
      const id = text(property(section, 'id'));
      assert.ok(!ids.has(id), `Duplicate section ID ${id}`);
      ids.add(id);
      assert.ok(text(property(section, 'title')).length >= 12);
      assert.ok(elements(property(section, 'paragraphs')).length >= 2);
    }
    const palette = palettes[slug]?.profile;
    assert.ok(palette, `${slug}: Missing institutional palette`);
    assert.deepEqual([palette.first.name, palette.first.hex, palette.second.name, palette.second.hex], expected.colors);
    assert.match(palette.source.href, /^https:\/\//);
    assert.equal(palette.source.checkedOn, '2026-11-28');
    assert.ok(palette.explanation.length > 70);
    assert.doesNotMatch(source, /<(?:img|Image)\b/i, 'No third-party imagery pending rights review');
  });

  test(`${slug}: every historical inline citation is listed in further reading`, () => {
    const { story, ast } = readStory(slug, expected.exportName);
    const list = elements(property(story, 'sources'));
    assert.ok(list.length >= expected.minimumSources, `${slug}: Too few sources`);
    const urls = new Set();
    for (const entry of list) {
      assert.ok(text(property(entry, 'title')).length > 5);
      assert.ok(text(property(entry, 'publisher')).length > 6);
      const url = text(property(entry, 'href'));
      assert.match(url, /^https:\/\//);
      assert.ok(!urls.has(url), `Repeated source URL: ${url}`);
      urls.add(url);
    }
    const cited = [];
    const scan = (node) => {
      if (ts.isJsxAttribute(node) && node.name.getText(ast) === 'href') {
        const expr = node.initializer?.expression;
        if (expr && ts.isStringLiteralLike(expr)) cited.push(expr.text);
      }
      ts.forEachChild(node, scan);
    };
    scan(property(story, 'sections'));
    assert.ok(cited.length >= 10, `${slug}: Too few inline historical citations`);
    for (const url of cited) assert.ok(urls.has(url), `${slug}: Citation missing from further reading: ${url}`);
  });
}

test('all twelve color histories are registered while prior eight remain untouched', () => {
  const registry = fs.readFileSync(path.join(root, 'lib', 'schoolColorStories.tsx'), 'utf8');
  for (const [slug, expected] of Object.entries(specs)) {
    assert.ok(registry.includes(`from "./colorStories/${slug}"`), `Import missing for ${slug}`);
    assert.ok(registry.includes(`[${expected.exportName}.schoolSlug]: ${expected.exportName}`), `Registry entry missing for ${slug}`);
  }
  for (const prior of [
    'byuColorStory', 'arizonaStateColorStory', 'arizonaColorStory', 'utahColorStory',
    'coloradoColorStory', 'kansasColorStory', 'kansasStateColorStory', 'iowaStateColorStory',
  ]) {
    assert.ok(registry.includes(`[${prior}.schoolSlug]: ${prior}`), `Existing story changed: ${prior}`);
  }
  assert.ok(Object.keys(palettes).length >= 36, "Previous reviewed palette coverage must remain");
  assert.match(palettes['texas-tech'].profile.explanation, /Raider Red #C30020/);
  assert.match(palettes.tcu.profile.explanation, /purple receiving visual emphasis/);
  assert.match(palettes.houston.profile.explanation, /not treated as an additional official/);
});
