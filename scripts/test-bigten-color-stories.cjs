/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const ts = require('typescript');

const bigTen = 'illinois indiana iowa maryland michigan michigan-state minnesota nebraska northwestern ohio-state oregon penn-state purdue rutgers ucla usc washington wisconsin'.split(' ');
const big12 = 'brigham-young arizona-state arizona utah colorado kansas kansas-state iowa-state baylor tcu texas-tech houston oklahoma-state cincinnati ucf west-virginia'.split(' ');
const lib = path.resolve(__dirname, '../lib');
const cache = new Map();

function load(file) {
  if (cache.has(file)) return cache.get(file).exports;
  if (file.endsWith('.json')) return require(file);
  const compiled = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    fileName: file,
    compilerOptions: {
      jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS,
      esModuleInterop: true, target: ts.ScriptTarget.ES2022,
    },
  });
  const compiledModule = { exports: {} };
  cache.set(file, compiledModule);
  const resolve = (request) => {
    if (!request.startsWith('.')) return require(request);
    const absolute = path.resolve(path.dirname(file), request);
    const resolved = [absolute, absolute + '.ts', absolute + '.tsx'].find((candidate) =>
      fs.existsSync(candidate) && fs.statSync(candidate).isFile()
    );
    assert.ok(resolved, `Cannot resolve ${request} from ${file}`);
    return load(resolved);
  };
  new Function('module', 'exports', 'require', compiled.outputText)(compiledModule, compiledModule.exports, resolve);
  return compiledModule.exports;
}

const { getSchoolColorStory } = load(path.join(lib, 'schoolColorStories.tsx'));
const { getSchoolColorPresentation } = load(path.join(lib, 'schoolColorPresentation.ts'));
const { getSchoolCardTheme, contrastRatio } = load(path.join(lib, 'schoolCardTheme.ts'));

function links(node) {
  if (Array.isArray(node)) return node.flatMap(links);
  if (!node?.props) return [];
  return [...(node.type === 'a' ? [node.props.href] : []), ...links(node.props.children)];
}

test('all 34 expected school slugs have active stories; an unknown slug does not', () => {
  assert.equal(bigTen.length, 18);
  assert.equal(new Set([...bigTen, ...big12]).size, 34);
  for (const slug of [...bigTen, ...big12]) assert.equal(getSchoolColorStory(slug)?.schoolSlug, slug);
  assert.equal(getSchoolColorStory('unknown-school'), null);
});

for (const slug of bigTen) {
  test(`${slug} has a linked story, a sourced profile and accessible contrast`, () => {
    const story = getSchoolColorStory(slug);
    const { profile, story: selection } = getSchoolColorPresentation(slug, {});
    assert.equal(story.profileTeaser.href, `/schools/${slug}/colors`);
    assert.ok(story.profileTeaser.introduction.length > 120);
    assert.ok(story.milestones.length >= 4 && story.milestones.length <= 6);
    assert.ok(story.sections.length >= 5);
    assert.equal(new Set(story.sections.map(({ id }) => id)).size, story.sections.length);
    const bibliography = new Set(story.sources.map(({ href }) => href));
    for (const section of story.sections) {
      assert.ok(section.title.trim());
      assert.ok(section.paragraphs.length > 0);
      for (const href of section.paragraphs.flatMap(links)) assert.ok(bibliography.has(href), href);
    }
    assert.ok(bibliography.size >= 4);
    for (const palette of [profile, selection]) {
      assert.equal(palette.verification, 'institutional-source');
      assert.match(palette.source.href, /^https:\/\//);
      assert.match(palette.first.hex, /^#[0-9A-F]{6}$/);
      assert.match(palette.second.hex, /^#[0-9A-F]{6}$/);
      assert.notEqual(palette.first.hex, palette.second.hex);
    }
    const theme = getSchoolCardTheme(slug, {});
    assert.ok(contrastRatio(theme.backgroundColor, theme.color) >= 4.5);
  });
}
