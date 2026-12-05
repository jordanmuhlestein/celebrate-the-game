/* eslint-disable @typescript-eslint/no-require-imports -- Node's CommonJS test runner loads isolated TypeScript modules for regression tests. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

const cache = new Map();
function load(name) {
  if (cache.has(name)) return cache.get(name);
  const filename = path.join(__dirname, "../lib/contributions", name + ".ts");
  const js = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true }
  }).outputText;
  const mod = { exports: {} };
  const localRequire = (id) => id === "server-only" ? {} : id === "./photo-safety" ? load("photo-safety") : id === "./photo-file-validation" ? load("photo-file-validation") : id === "./photo-moderation" ? load("photo-moderation") : id === "./photo-permissions" ? load("photo-permissions") : id === "./photo-image-sanitizer" ? load("photo-image-sanitizer") : id === "./photo-screening-pipeline" ? load("photo-screening-pipeline") : require(id);
  vm.runInThisContext("(function(require,module,exports){" + js + "\n})",
    { filename })(localRequire, mod, mod.exports);
  cache.set(name, mod.exports);
  return mod.exports;
}
const rights = load("photo-permissions");
const gate = load("photo-safety");
const magic = load("photo-file-validation");
const moderation = load("photo-moderation");
const consent = () => ({
  photoId:"01111111-1111-4111-8111-111111111111",
  permissionVersion: rights.PHOTO_PERMISSION_VERSION,
  photographerName:"Photographer",creditPreference:"named",
  photographerCredit:"Photographer",rightsDeclaration:"creator",
  writtenAuthorizationConfirmed:false,websiteEditorial:true,
  identifiableChildren:false,identifiablePeople:false,consentAttested:true
});
const passing = () => ({
  verifiedFileSha256:"a".repeat(64),fileDecoded:true,
  malwareScanPassed:true,aiModerationPassed:true,
  illegalContentSafeguardsPassed:true,metadataStripped:true,
  signedReviewDerivativePath:"safe/test/thumb.webp",
  scannerVersion:"v1",scannedAt:new Date().toISOString()
});

test("per-image permission cannot silently include marketing use", () => {
  assert.equal(rights.validatePhotoConsent(consent()).websiteEditorial,true);
  for (const extra of [{ctgPromotion:false},{socialMedia:true}]) {
    assert.throws(() => rights.validatePhotoConsent({...consent(),...extra}));
  }
  assert.match(rights.PHOTO_PERMISSION_COPY.requiredWebsite,/advertising/);
});
test("version, photographer authority and anonymous credits are enforced", () => {
  assert.throws(() => rights.validatePhotoConsent({...consent(),permissionVersion:"v1"}));
  assert.throws(() => rights.validatePhotoConsent({...consent(),rightsDeclaration:"authorized_agent"}));
  assert.throws(() => rights.validatePhotoConsent({...consent(),creditPreference:"anonymous"}));
  assert.equal(rights.validatePhotoConsent({...consent(),creditPreference:"anonymous",
    photographerCredit:""}).photographerCredit,"");
});
test("license can be sealed only to a full SHA-256 image fingerprint", () => {
  assert.throws(() => rights.sealPhotoConsent(consent(),"bad",new Date().toISOString()));
  assert.equal(rights.sealPhotoConsent(consent(),"f".repeat(64),
    new Date().toISOString()).uploadSha256,"f".repeat(64));
});
test("founder previews fail closed on missing or failed safeguards", () => {
  assert.equal(gate.safeForFounderPreview("awaiting_scan",passing(),true),false);
  assert.equal(gate.safeForFounderPreview("safe_for_review",passing(),false),false);
  for (const key of ["fileDecoded","malwareScanPassed","aiModerationPassed",
    "illegalContentSafeguardsPassed","metadataStripped"]) {
    assert.equal(gate.safeForFounderPreview("safe_for_review",
      {...passing(),[key]:false},true),false);
  }
  assert.equal(gate.safeForFounderPreview("safe_for_review",passing(),true),true);
});
test("file MIME is cross-checked against magic bytes", () => {
  const png=Buffer.from([137,80,78,71,13,10,26,10,0,0]);
  assert.equal(magic.inspectPhotoBytes(png,"image/png").mime,"image/png");
  assert.throws(() => magic.inspectPhotoBytes(png,"image/jpeg"));
  assert.throws(() => magic.inspectPhotoBytes(Buffer.from("bogus"),"image/png"));
  assert.throws(() => gate.validatePhotoFileMetadata("image/svg+xml",20));
});
test("moderation requires an independent unlawful-content precheck", async () => {
  await assert.rejects(moderation.moderateScreenedImage(
    Buffer.from("test"),"image/png",
    {illegalContentPrecheck:"missing",apiKey:"test"}),/has not cleared/);
});
test("moderation provider failures never become clean images", async () => {
  const previous=globalThis.fetch;
  try {
    globalThis.fetch=async()=>({ok:false,status:503});
    await assert.rejects(moderation.moderateScreenedImage(
      Buffer.from("test"),"image/png",
      {illegalContentPrecheck:"cleared",apiKey:"test"}),/unavailable/);
  } finally {globalThis.fetch=previous;}
});

const pipeline = load("photo-screening-pipeline");
const validPng = Buffer.from([137,80,78,71,13,10,26,10,0,0]);
const validJpeg = Buffer.from([255,216,255,224,0,0,0,0]);
function checks(calls, legality="cleared") {
  return {
    malwareCheck: async () => { calls.push("malware"); return "clean"; },
    illegalContentCheck: async () => { calls.push("specialized"); return legality; },
    decodeAndSanitize: async () => {
      calls.push("sanitize");
      return {preview: validJpeg,previewMime:"image/jpeg",decoded:true,
        metadataRemoved:true,width:1,height:1};
    },
    moderate: async () => { calls.push("general"); return {
      status:"passed",model:"mock-moderation",categories:{},inspectedAt:new Date().toISOString()
    }; },
  };
}
test("specialized safety check precedes general AI moderation", async () => {
  const calls=[];
  const result=await pipeline.screenPhotoCandidate(validPng,"image/png",checks(calls),"trusted-v1");
  assert.deepEqual(calls,["malware","specialized","sanitize","general"]);
  assert.equal(result.originalMime,"image/png");
});
test("flagged unlawful content never reaches decode or general moderation", async () => {
  const calls=[];
  await assert.rejects(pipeline.screenPhotoCandidate(
    validPng,"image/png",checks(calls,"quarantine"),"trusted-v1"),
    /cannot be presented/);
  assert.deepEqual(calls,["malware","specialized"]);
});
test("missing actual scanner dependencies always fails closed", async () => {
  await assert.rejects(pipeline.screenPhotoCandidate(validPng,"image/png",{},"v1"),
    /cannot be presented/);
});

const upload = load("photo-upload-intent");
test("private staging never issues upload token or exposes public path", () => {
  const intent = upload.preparePrivatePhotoIntent({
    submissionId: "02222222-2222-4222-8222-222222222222",
    declaredMime: "image/jpeg", reportedSize: 5000,
    permission: consent(),
  });
  assert.equal(intent.photoId, consent().photoId);
  assert.equal(intent.bucket, "ctg-fan-photo-quarantine");
  assert.equal(intent.privateObjectPath,
    "quarantine/02222222-2222-4222-8222-222222222222/01111111-1111-4111-8111-111111111111.jpg");
  assert.equal(intent.status, "awaiting_scan");
  assert.equal("uploadToken" in intent, false);
  assert.equal("signedUrl" in intent, false);
});
test("private staging rejects photo ID mismatch, invalid mime and promotional rights", () => {
  const base = {
    submissionId: "02222222-2222-4222-8222-222222222222",
    declaredMime: "image/jpeg", reportedSize: 5000, permission: consent(),
  };
  assert.throws(() => upload.preparePrivatePhotoIntent({...base,photoId:"03333333-3333-4333-8333-333333333333"}));
  assert.throws(() => upload.preparePrivatePhotoIntent({...base,declaredMime:"image/svg+xml"}));
  assert.throws(() => upload.preparePrivatePhotoIntent({...base,permission:{...consent(),ctgPromotion:true}}));
  assert.throws(() => upload.preparePrivatePhotoIntent({...base,reportedSize: 11*1024*1024}));
});

test("malware rejection stops specialized and general image processing", async () => {
  const calls=[];
  const deps=checks(calls);
  deps.malwareCheck=async()=>{ calls.push("malware"); return "blocked"; };
  await assert.rejects(pipeline.screenPhotoCandidate(
    validPng,"image/png",deps,"trusted-v1"), /cannot be presented/);
  assert.deepEqual(calls,["malware"]);
});
test("scanner exceptions cannot become clean photos", async () => {
  const calls=[];
  const deps=checks(calls);
  deps.illegalContentCheck=async()=>{
    calls.push("specialized");
    throw new Error("provider unavailable");
  };
  await assert.rejects(pipeline.screenPhotoCandidate(
    validPng,"image/png",deps,"trusted-v1"),/provider unavailable/);
  assert.deepEqual(calls,["malware","specialized"]);
});
test("metadata stripping failure blocks moderation and founder preview", async () => {
  const calls=[];
  const deps=checks(calls);
  deps.decodeAndSanitize=async()=>{calls.push("sanitize");return {
    preview:validJpeg,previewMime:"image/jpeg",decoded:true,metadataRemoved:false,
    width:1,height:1
  }};
  await assert.rejects(pipeline.screenPhotoCandidate(
    validPng,"image/png",deps,"trusted-v1"),/cannot be presented/);
  assert.deepEqual(calls,["malware","specialized","sanitize"]);
});
test("sanitized derivative with a false image signature is rejected before AI", async () => {
  const calls=[];
  const deps=checks(calls);
  deps.decodeAndSanitize=async()=>{calls.push("sanitize");return {
    preview:Buffer.from("malformed"),previewMime:"image/jpeg",decoded:true,
    metadataRemoved:true,width:1,height:1
  }};
  await assert.rejects(pipeline.screenPhotoCandidate(
    validPng,"image/png",deps,"trusted-v1"),/cannot be presented/);
  assert.deepEqual(calls,["malware","specialized","sanitize"]);
});

test("real image sanitizer creates a decoded, metadata-free WebP preview", async () => {
  const sharp=require("sharp");
  const sanitizer=load("photo-image-sanitizer");
  const original=await sharp({create:{
    width:110,height:70,channels:3,background:"#184a50"
  }}).jpeg().toBuffer();
  const cleaned=await sanitizer.decodeAndSanitizePhoto(original,"image/jpeg");
  assert.equal(cleaned.previewMime,"image/webp");
  assert.equal(cleaned.metadataRemoved,true);
  assert.equal(cleaned.decoded,true);
  assert.equal(cleaned.width,110);
  assert.equal(cleaned.height,70);
  const metadata=await sharp(cleaned.preview).metadata();
  assert.equal(metadata.exif,undefined);
  assert.equal(metadata.xmp,undefined);
  assert.equal(metadata.iptc,undefined);
  assert.equal(metadata.icc,undefined);
});
test("real image sanitizer rejects malformed pixels and mismatched MIME", async () => {
  const sharp=require("sharp");
  const sanitizer=load("photo-image-sanitizer");
  const original=await sharp({create:{
    width:10,height:10,channels:3,background:"red"
  }}).png().toBuffer();
  await assert.rejects(sanitizer.decodeAndSanitizePhoto(original,"image/jpeg"));
  await assert.rejects(sanitizer.decodeAndSanitizePhoto(
    Buffer.from([255,216,255,224,0,0,0,0]),"image/jpeg"));
});

test("pipeline uses real sanitizer only after approved preliminary checks", async () => {
  const sharp=require("sharp");
  const calls=[];
  const source=await sharp({create:{width:28,height:17,channels:3,background:"#234448"}}).png().toBuffer();
  const deps=checks(calls);
  deps.decodeAndSanitize=async (image,mime)=>{
    calls.push("sanitize");
    return pipeline.trustedImageDecoder(image,mime);
  };
  const result=await pipeline.screenPhotoCandidate(source,"image/png",deps,"trusted-test");
  assert.deepEqual(calls,["malware","specialized","sanitize","general"]);
  assert.equal(result.previewMime,"image/webp");
  assert.equal(result.previewWidth,28);
  assert.equal(result.previewHeight,17);
  assert.equal((await sharp(result.preview).metadata()).exif,undefined);
});

const childSafety = load("photo-child-safety");
const childOptions = () => ({ apiKey: "test-not-a-secret", organizationApproved: true });
test("specialized child-safety model denies requests without organizational approval", async () => {
  const originalFetch=globalThis.fetch;
  let calls=0;
  try {
    globalThis.fetch=async()=>{calls++;throw Error("Network must never be contacted");};
    await assert.rejects(childSafety.screenPotentialChildAbuseImage(validPng,"image/png",
      {apiKey:"test-not-a-secret",organizationApproved:false}),/not configured/);
    assert.equal(calls,0);
  } finally {globalThis.fetch=originalFetch;}
});
test("specialized classifier blocks positives and accepts only full negative response", async () => {
  const originalFetch=globalThis.fetch;
  try {
    for (const flagged of [false,true]) {
      globalThis.fetch=async (_url,request)=>{
        const payload=JSON.parse(request.body);
        assert.equal(payload.model,"omni-moderation-csam-latest");
        assert.equal(payload.input.length,1);
        return {ok:true,json:async()=>({
          model:"omni-moderation-csam-latest",
          results:[{ flagged, categories:{"likely-csam":flagged,"likely-csam/gen-ai":false} }]
        })};
      };
      assert.equal(await childSafety.screenPotentialChildAbuseImage(
        validPng,"image/png",childOptions()),flagged?"quarantine":"cleared");
    }
  } finally {globalThis.fetch=originalFetch;}
});
test("specialized classifier fails closed on provider errors and incomplete results", async () => {
  const originalFetch=globalThis.fetch;
  try {
    globalThis.fetch=async()=>({ok:false,status:403});
    await assert.rejects(childSafety.screenPotentialChildAbuseImage(
      validPng,"image/png",childOptions()),/unavailable/);
    globalThis.fetch=async()=>({ok:true,json:async()=>({
      model:"omni-moderation-csam-latest",
      results:[{flagged:false,categories:{"likely-csam":false}}]
    })});
    await assert.rejects(childSafety.screenPotentialChildAbuseImage(
      validPng,"image/png",childOptions()),/Incomplete/);
  } finally {globalThis.fetch=originalFetch;}
});

const providerReadiness = load("photo-provider-readiness");
test("private photo integrations stay blocked with no provider approvals", () => {
  const result = providerReadiness.evaluatePhotoProviderReadiness({});
  assert.equal(result.readyForPrivateIntegrationTest,false);
  assert.ok(result.blockers.length>=6);
  assert.ok(result.blockers.some(x=>x.includes("child-safety")));
  assert.ok(result.blockers.some(x=>x.includes("reporting")));
});
test("provider readiness requires uploads disabled even when providers are provisioned", () => {
  const configured = {
    CTG_PHOTO_UPLOADS_ENABLED:"0",
    CTG_PHOTO_SPECIALIZED_ACCESS_APPROVED:"1",
    CTG_PHOTO_SPECIALIZED_API_KEY:"mock-nonsecret-key-not-live",
    CTG_PHOTO_KNOWN_IMAGE_MATCHING_APPROVED:"1",
    CTG_PHOTO_MALWARE_WORKER_VERIFIED:"1",
    CTG_PHOTO_REPORTING_PROCEDURE_APPROVED:"1",
    CTG_PHOTO_PRIVATE_WORKER_VERIFIED:"1",
  };
  const r=providerReadiness.evaluatePhotoProviderReadiness(configured);
  assert.equal(r.readyForPrivateIntegrationTest,true);
  const disallowed=providerReadiness.evaluatePhotoProviderReadiness({
    ...configured,CTG_PHOTO_UPLOADS_ENABLED:"1",
  });
  assert.equal(disallowed.readyForPrivateIntegrationTest,false);
  assert.ok(disallowed.blockers.some(x=>x.includes("disabled")));
});
test("provider readiness never leaks credentials in diagnostic blockers", () => {
  const secret="this-is-a-test-secret-not-real";
  const r=providerReadiness.evaluatePhotoProviderReadiness({
    CTG_PHOTO_SPECIALIZED_API_KEY: secret,
  });
  assert.equal(JSON.stringify(r).includes(secret),false);
});

const privateWorker = load("photo-private-worker");
test("private worker screens, archives private derivative, and promotes only after approval", async () => {
  const sharp=require("sharp");
  const original=await sharp({create:{width:18,height:12,channels:3,background:"#184a50"}}).png().toBuffer();
  const originalHash=magic.inspectPhotoBytes(original,"image/png").sha256;
  const photoId="01111111-1111-4111-8111-111111111111";
  const steps=[],derivativePath=`safe/${photoId}/preview.webp`;
  let stored;
  const port={
    claim:async()=>{steps.push("claim");return true;},
    readOriginal:async()=>{steps.push("read");return original;},
    hasMatchingLicense:async(_id,sha)=>{steps.push("license");return sha===originalHash;},
    writeSafeDerivative:async(_id,bytes)=>{steps.push("write");stored=bytes;return derivativePath;},
    completeSafe:async(_id,info)=>{steps.push("complete");assert.equal(info.derivativePath,derivativePath);return true;},
    deleteSafeDerivative:async()=>{steps.push("delete");},
    quarantine:async()=>{steps.push("quarantine");},
  };
  const scanner=checks(steps);
  scanner.decodeAndSanitize=async (b,m)=>{steps.push("sanitize");return pipeline.trustedImageDecoder(b,m);};
  const result=await privateWorker.processPrivatePhotoJob(
    {photoId,originalSha256:originalHash,declaredMime:"image/png"},port,scanner,"test-scanner");
  assert.equal(result,"screened");
  assert.ok(Buffer.isBuffer(stored));
  assert.deepEqual(steps,["claim","read","malware","specialized","sanitize","general","license","write","complete"]);
});
test("private worker quarantines and deletes sanitized derivative when promotion fails", async () => {
  const sharp=require("sharp");
  const original=await sharp({create:{width:12,height:10,channels:3,background:"blue"}}).png().toBuffer();
  const photoId="01111111-1111-4111-8111-111111111111";
  const originalSha256=magic.inspectPhotoBytes(original,"image/png").sha256;
  const calls=[];
  const port={
    claim:async()=>true, readOriginal:async()=>original,
    hasMatchingLicense:async()=>true,
    writeSafeDerivative:async()=>`safe/${photoId}/thumb.webp`,
    completeSafe:async()=>false,
    deleteSafeDerivative:async()=>{calls.push("delete");},
    quarantine:async()=>{calls.push("quarantine");},
  };
  const deps=checks([]);
  deps.decodeAndSanitize=pipeline.trustedImageDecoder;
  const result=await privateWorker.processPrivatePhotoJob(
    {photoId,originalSha256,declaredMime:"image/png"},port,deps,"trusted-test");
  assert.equal(result,"quarantined");
  assert.deepEqual(calls,["delete","quarantine"]);
});
test("private worker rejects tampered original fingerprints and missing license", async () => {
  const sharp=require("sharp");
  const original=await sharp({create:{width:11,height:9,channels:3,background:"red"}}).png().toBuffer();
  const photoId="01111111-1111-4111-8111-111111111111";
  const calls=[];
  const port={
    claim:async()=>true,readOriginal:async()=>original,
    hasMatchingLicense:async()=>{calls.push("license");return false;},
    writeSafeDerivative:async()=>{calls.push("write");return "bad";},
    completeSafe:async()=>{calls.push("complete");return true;},
    deleteSafeDerivative:async()=>{calls.push("delete");},
    quarantine:async()=>{calls.push("quarantine");},
  };
  const deps=checks([]);
  deps.decodeAndSanitize=pipeline.trustedImageDecoder;
  const noLicense=await privateWorker.processPrivatePhotoJob(
    {photoId,originalSha256:magic.inspectPhotoBytes(original,"image/png").sha256,declaredMime:"image/png"},
    port,deps,"trusted-test");
  assert.equal(noLicense,"quarantined");
  assert.deepEqual(calls,["license","quarantine"]);
  calls.length=0;
  const tamper=await privateWorker.processPrivatePhotoJob(
    {photoId,originalSha256:"f".repeat(64),declaredMime:"image/png"},
    port,deps,"trusted-test");
  assert.equal(tamper,"quarantined");
  assert.deepEqual(calls,["quarantine"]);
});
