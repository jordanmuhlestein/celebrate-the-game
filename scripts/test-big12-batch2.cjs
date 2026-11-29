/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const ts = require('typescript');
const root = path.join(__dirname, '..');
const paletteRegistry = require('../lib/verifiedSchoolColorPalettes.json');

const schools = {
  colorado: {exportName:'coloradoColorStory',title:'Where Colorado’s Silver and Gold Went',primary:'#000000',secondary:'#CFB87C',minSources:12},
  kansas: {exportName:'kansasColorStory',title:'The Colors That Fit Kansas’ Song',primary:'#E8000D',secondary:'#0051BA',minSources:9},
  'kansas-state': {exportName:'kansasStateColorStory',title:'The Many Lives of Kansas State Purple',primary:'#512888',secondary:'#FFFFFF',minSources:10},
  'iowa-state': {exportName:'iowaStateColorStory',title:'What Iowa State Put on a Sweater',primary:'#C8102E',secondary:'#F1BE48',minSources:9},
};

function prop(node,name) {
  assert.ok(ts.isObjectLiteralExpression(node),'Expected object literal');
  const p = node.properties.find(p=>ts.isPropertyAssignment(p) && p.name.getText().replace(/["']/g,'')===name);
  assert.ok(p,`Missing ${name}`);
  return p.initializer;
}
function str(node) {
  assert.ok(ts.isStringLiteralLike(node),`Expected string, got ${ts.SyntaxKind[node.kind]}`);
  return node.text;
}
function array(node) {
  assert.ok(ts.isArrayLiteralExpression(node),'Expected array');
  return node.elements;
}
function parseSchool(slug, exported) {
  const filename=path.join(root,'lib','colorStories',`${slug}.tsx`);
  const source=fs.readFileSync(filename,'utf8');
  const syntax=ts.createSourceFile(filename,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  assert.equal(syntax.parseDiagnostics.length,0,`${slug} malformed TSX`);
  let story;
  for(const statement of syntax.statements) {
    if(!ts.isVariableStatement(statement))continue;
    for (const decl of statement.declarationList.declarations) {
      if(decl.name.getText(syntax)===exported)story=decl.initializer;
    }
  }
  assert.ok(story,`${slug} story export missing`);
  return {story,syntax,source};
}

for(const [slug,spec] of Object.entries(schools)) {
  test(`${slug}: story, teaser, dated moments, and institutional palette are wired`,()=>{
    const {story,source} = parseSchool(slug,spec.exportName);
    assert.equal(str(prop(story,'schoolSlug')),slug);
    assert.equal(str(prop(story,'title')),spec.title);
    assert.ok(str(prop(story,'deck')).length>45);
    const teaser=prop(story,'profileTeaser');
    assert.equal(str(prop(teaser,'href')),`/schools/${slug}/colors`);
    assert.ok(str(prop(teaser,'introduction')).length>100);
    const milestones=array(prop(story,'milestones'));
    assert.equal(milestones.length,4);
    const sections=array(prop(story,'sections'));
    assert.equal(sections.length,4);
    const ids=new Set();
    for(const s of sections){
      const id=str(prop(s,'id'));
      assert.ok(!ids.has(id),`${slug}: repeated section id`);
      ids.add(id);
      assert.ok(str(prop(s,'title')).length>8);
      assert.ok(array(prop(s,'paragraphs')).length>=2);
    }
    const palette=paletteRegistry[slug]?.profile;
    assert.ok(palette,`${slug}: missing source-reviewed palette`);
    assert.equal(palette.first.hex,spec.primary);
    assert.equal(palette.second.hex,spec.secondary);
    assert.ok(palette.source.href.startsWith('https://'));
    assert.ok(palette.explanation.length>=50);
    assert.doesNotMatch(source,/<(?:img|Image)\b/i,`${slug}: image usage requires separate rights review`);
  });

  test(`${slug}: every inline citation is included in Sources and further reading`,()=>{
    const {story,syntax}=parseSchool(slug,spec.exportName);
    const sourceList=array(prop(story,'sources'));
    assert.ok(sourceList.length>=spec.minSources,`${slug}: expected at least ${spec.minSources} sources`);
    const allSources=new Set();
    for(const entry of sourceList) {
      assert.ok(str(prop(entry,'title')).length>=2);
      assert.ok(str(prop(entry,'publisher')).length>3);
      const url=str(prop(entry,'href'));
      assert.ok(url.startsWith('https://'),`${slug}: source URL must be HTTPS`);
      assert.ok(!allSources.has(url),`${slug}: repeated source URL`);
      allSources.add(url);
    }
    const cited=[];
    const scan=(node)=>{
      if(ts.isJsxAttribute(node) && node.name.getText(syntax)==='href'){
        const expr=node.initializer?.expression;
        if(expr && ts.isStringLiteralLike(expr))cited.push(expr.text);
      }
      ts.forEachChild(node,scan);
    };
    scan(story);
    assert.ok(cited.length>=10,`${slug}: article missing inline linked citations`);
    for(const url of cited)assert.ok(allSources.has(url),`${slug}: body citation is absent from reading list: ${url}`);
  });
}

test('registry activates all eight color stories and does not rewrite existing stories',()=>{
  const registry=fs.readFileSync(path.join(root,'lib','schoolColorStories.tsx'),'utf8');
  for(const [slug,spec] of Object.entries(schools)){
    assert.ok(registry.includes(`from "./colorStories/${slug}"`),`${slug}: import missing`);
    assert.ok(registry.includes(`[${spec.exportName}.schoolSlug]: ${spec.exportName}`),`${slug}: lookup missing`);
  }
  for(const legacy of ['byuColorStory','arizonaStateColorStory','arizonaColorStory','utahColorStory']){
    assert.ok(registry.includes(`[${legacy}.schoolSlug]: ${legacy}`),`${legacy}: existing story missing`);
  }
  assert.ok(Object.keys(paletteRegistry).length >= 36, "Previous reviewed palette coverage must remain");
  assert.match(paletteRegistry['kansas-state'].profile.explanation,/sole official school color/);
  assert.match(paletteRegistry.colorado.profile.explanation,/historic silver and gold/);
});
