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
  const localRequire = (id) => id === "server-only" ? {} : id === "./photo-safety" ? load("photo-safety") : id === "./photo-file-validation" ? load("photo-file-validation") : id === "./photo-moderation" ? load("photo-moderation") : id === "./photo-permissions" ? load("photo-permissions") : id === "./photo-image-sanitizer" ? load("photo-image-sanitizer") : id === "./photo-screening-pipeline" ? load("photo-screening-pipeline") : id === "./photo-provider-readiness" ? load("photo-provider-readiness") : require(id);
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
  officialSocialMedia:true,
  identifiableChildren:false,identifiablePeople:false,consentAttested:true
});
const passing = () => ({
  verifiedFileSha256:"a".repeat(64),fileDecoded:true,
  malwareScanPassed:true,aiModerationPassed:true,
  illegalContentSafeguardsPassed:true,metadataStripped:true,
  signedReviewDerivativePath:"safe/test/thumb.webp",
  scannerVersion:"v1",scannedAt:new Date().toISOString()
});

test("v3 photo permission explicitly includes official social posts but never paid marketing", () => {
  assert.equal(rights.validatePhotoConsent(consent()).websiteEditorial,true);
  assert.equal(rights.validatePhotoConsent(consent()).officialSocialMedia,true);
  assert.throws(() => rights.validatePhotoConsent({...consent(),officialSocialMedia:false}));
  assert.match(rights.PHOTO_PERMISSION_COPY.requiredWebsite,/official social media accounts/);
  assert.match(rights.PHOTO_PERMISSION_COPY.requiredWebsite,/does not guarantee publication/i);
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
  assert.deepEqual(steps,["claim","read","license","malware","specialized","sanitize","general","write","complete"]);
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
  const deps=checks(calls);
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

test("private worker records a restricted unlawful-content reason and never writes a preview", async () => {
  const photoId="01111111-1111-4111-8111-111111111111";
  const original=await require("sharp")({create:{width:8,height:8,channels:3,background:"blue"}}).png().toBuffer();
  const originalSha256=magic.inspectPhotoBytes(original,"image/png").sha256;
  const steps=[];
  const scanners=checks(steps);
  scanners.illegalContentCheck=async()=>{steps.push("specialized");return "quarantine";};
  const port={
    claim:async()=>true,readOriginal:async()=>original,hasMatchingLicense:async()=>true,
    writeSafeDerivative:async()=>{steps.push("write");},
    quarantine:async(_id,reason)=>{steps.push(reason);},
  };
  assert.equal(await privateWorker.processPrivatePhotoJob(
    {photoId,originalSha256,declaredMime:"image/png"},port,scanners,"test-scanner"),"quarantined");
  assert.deepEqual(steps,["malware","specialized","unlawful_content"]);
});

test("private worker surfaces cleanup and quarantine failures without leaking storage details", async () => {
  const photoId="01111111-1111-4111-8111-111111111111";
  const original=await require("sharp")({create:{width:8,height:8,channels:3,background:"blue"}}).png().toBuffer();
  const originalSha256=magic.inspectPhotoBytes(original,"image/png").sha256;
  const job={photoId,originalSha256,declaredMime:"image/png"};
  const scanners=checks([]);
  scanners.decodeAndSanitize=pipeline.trustedImageDecoder;
  let holds=0;
  const port={
    claim:async()=>true,readOriginal:async()=>original,hasMatchingLicense:async()=>true,
    writeSafeDerivative:async()=>`safe/${photoId}/preview.webp`,completeSafe:async()=>false,
    deleteSafeDerivative:async()=>{throw new Error("private storage detail");},
    quarantine:async()=>{holds++;},
  };
  await assert.rejects(privateWorker.processPrivatePhotoJob(job,port,scanners,"test-scanner"),
    {message:"Private photo preview cleanup requires reconciliation."});
  assert.equal(holds,1);
  port.quarantine=async()=>{throw new Error("private database detail");};
  await assert.rejects(privateWorker.processPrivatePhotoJob(job,port,scanners,"test-scanner"),
    {message:"Private photo quarantine could not be confirmed."});
  port.completeSafe=async()=>{throw new Error("database response lost");};
  port.deleteSafeDerivative=async()=>{assert.fail("Retain the derivative for reconciliation");};
  port.quarantine=async()=>{holds++;};
  await assert.rejects(privateWorker.processPrivatePhotoJob(job,port,scanners,"test-scanner"),
    {message:"Private photo promotion requires reconciliation."});
  assert.equal(holds,1);
});

const storagePort = load("photo-supabase-private-port");
const photoPortEnv = () => ({
  CTG_CONTRIBUTE_DB_URL:"https://wkgyajmdxygnbfwxdgrz.supabase.co",
  CTG_CONTRIBUTE_DB_SECRET_KEY:"offline-test-service-key-padding-00000000000",
  CTG_PHOTO_PRIVATE_PORT_ENABLED:"1",
  CTG_PHOTO_UPLOADS_ENABLED:"0",
  CTG_PHOTO_SPECIALIZED_ACCESS_APPROVED:"1",
  CTG_PHOTO_SPECIALIZED_API_KEY:"offline-test-specialized-key-000",
  CTG_PHOTO_KNOWN_IMAGE_MATCHING_APPROVED:"1",
  CTG_PHOTO_MALWARE_WORKER_VERIFIED:"1",
  CTG_PHOTO_REPORTING_PROCEDURE_APPROVED:"1",
  CTG_PHOTO_PRIVATE_WORKER_VERIFIED:"1",
});
function photoPortFixture(original, {allowPromotion=true,badObjectPath=false,directUpload=false,badReceipt=false,missingReceipt=false}={}) {
  const photoId="01111111-1111-4111-8111-111111111111";
  const submissionId="02222222-2222-4222-8222-222222222222";
  const sha=magic.inspectPhotoBytes(original,"image/png").sha256;
  let state="awaiting_scan";
  const objects=new Map(), calls=[];
  const client={
    from(table){
      let operation="read",updateValue=null;
      const filters={};
      const q={
        update(value){operation="update";updateValue=value;return q;},
        select(){return q;},
        eq(key,value){filters[key]=value;return q;},
        limit(){return q;},
        async maybeSingle(){
          if(table==="ctg_photo_submissions" && operation==="update"){
            if(state==="awaiting_scan" && filters.photo_id===photoId &&
                filters.screening_state==="awaiting_scan"){
              state="scanning";calls.push("claim");return {data:{photo_id:photoId},error:null};
            }
            if(state==="scanning" && filters.photo_id===photoId &&
                filters.screening_state==="scanning" && updateValue.screening_state==="quarantined"){
              state="quarantined";calls.push("quarantine");return {data:{photo_id:photoId},error:null};
            }
            return {data:null,error:null};
          }
          if(table==="ctg_photo_upload_reservations"){
            calls.push("reservation");
            return {data:missingReceipt?null:{
              photo_id:photoId,submission_id:submissionId,
              object_path:`quarantine/${submissionId}/${photoId}.png`,
              state:"stored",received_sha256:badReceipt?"f".repeat(64):sha,
            },error:null};
          }
          if(table==="ctg_photo_license_acceptances"){
            calls.push("license");
            return {data:filters.photo_id===photoId && filters.photo_sha256===sha ?
              {photo_id:photoId}:null,error:null};
          }
          throw new Error("Unexpected private query: "+table);
        },
        async single(){
          if(table==="ctg_photo_submissions") {
            calls.push("read_record");
            return {data:{
              submission_id:directUpload?null:submissionId,
              object_path:badObjectPath?"other/untrusted.png":
                `quarantine/${submissionId}/${photoId}.png`,
              reported_mime_type:"image/png",
              reported_size_bytes:original.length,
              screening_state:state,
            },error:null};
          }
          throw new Error("Unexpected single query: "+table);
        },
        then(resolve,reject){
          if(table==="ctg_photo_rights_withdrawals")return Promise.resolve({data:[],error:null}).then(resolve,reject);
          return Promise.reject(new Error("Unexpected awaited query: "+table)).then(resolve,reject);
        }
      };
      return q;
    },
    storage:{
      from(bucket){
        if(!["ctg-fan-photo-quarantine","ctg-fan-photo-safe-previews"].includes(bucket)) throw Error("Unexpected bucket");
        return {
          async download(path){
            calls.push("download:"+bucket);
            if(bucket!=="ctg-fan-photo-quarantine" || badObjectPath) return {data:null,error:Error("wrong path")};
            assert.equal(path,`quarantine/${submissionId}/${photoId}.png`);
            return {data:new Blob([Uint8Array.from(original)],{type:"image/png"}),error:null};
          },
          async upload(path,buffer,options){
            calls.push("upload:"+bucket);
            assert.equal(bucket,"ctg-fan-photo-safe-previews");
            assert.equal(options.upsert,false);
            assert.equal(options.contentType,"image/webp");
            objects.set(path,buffer);
            return {data:{path},error:null};
          },
          async remove(paths){
            calls.push("remove:"+bucket);
            assert.equal(bucket,"ctg-fan-photo-safe-previews");
            for(const p of paths)objects.delete(p);
            return {data:paths,error:null};
          },
        };
      }
    },
    async rpc(name,args) {
      calls.push("rpc:"+name);
      assert.equal(name,"ctg_pilot_promote_scanned_photo");
      assert.equal(args.p_photo_id,photoId);
      assert.equal(args.p_original_sha256,sha);
      assert.ok(objects.has(args.p_derivative_path));
      assert.equal(state,"scanning");
      if (allowPromotion)state="safe_for_review";
      return {data:allowPromotion,error:null};
    }
  };
  return {client,calls,objects,photoId,sha,getState:()=>state};
}
test("Supabase private photo adapter cannot be constructed without verified prerequisites", () => {
  assert.throws(()=>storagePort.createDevelopmentPrivatePhotoPort({}),/disabled/);
  assert.throws(()=>storagePort.createDevelopmentPrivatePhotoPort({
    ...photoPortEnv(),CTG_CONTRIBUTE_DB_URL:"https://uvyojkqnuaxxellhomsp.supabase.co",
  }),/disabled/);
  assert.throws(()=>storagePort.createDevelopmentPrivatePhotoPort({
    ...photoPortEnv(),CTG_PHOTO_UPLOADS_ENABLED:"1",
  }),/disabled/);
});
test("private Supabase adapter uses only quarantined original, private derivative and atomic RPC", async () => {
  const sharp=require("sharp");
  const original=await sharp({create:{width:22,height:13,channels:3,background:"green"}}).png().toBuffer();
  const fixture=photoPortFixture(original);
  const port=storagePort.createDevelopmentPrivatePhotoPort(photoPortEnv(),fixture.client);
  const deps=checks([]);
  deps.decodeAndSanitize=pipeline.trustedImageDecoder;
  assert.equal(await privateWorker.processPrivatePhotoJob(
    {photoId:fixture.photoId,originalSha256:fixture.sha,declaredMime:"image/png"},
    port,deps,"offline-fixture"),"screened");
  assert.equal(fixture.getState(),"safe_for_review");
  assert.equal(fixture.objects.size,1);
  assert.deepEqual(fixture.calls,[
    "claim","read_record","download:ctg-fan-photo-quarantine",
    "license","upload:ctg-fan-photo-safe-previews",
    "rpc:ctg_pilot_promote_scanned_photo",
  ]);
});
test("private adapter accepts a staged direct upload only with an exact stored receipt", async () => {
  const sharp=require("sharp");
  const original=await sharp({create:{width:18,height:10,channels:3,background:"navy"}}).png().toBuffer();
  const fixture=photoPortFixture(original,{directUpload:true});
  const port=storagePort.createDevelopmentPrivatePhotoPort(photoPortEnv(),fixture.client);
  const deps=checks([]);
  deps.decodeAndSanitize=pipeline.trustedImageDecoder;
  assert.equal(await privateWorker.processPrivatePhotoJob(
    {photoId:fixture.photoId,originalSha256:fixture.sha,declaredMime:"image/png"},
    port,deps,"offline-fixture"),"screened");
  assert.deepEqual(fixture.calls.slice(0,4),[
    "claim","read_record","reservation","download:ctg-fan-photo-quarantine",
  ]);
});
test("direct uploads without a valid receipt never reach image decoding or founder review", async () => {
  const sharp=require("sharp");
  const original=await sharp({create:{width:11,height:9,channels:3,background:"red"}}).png().toBuffer();
  for(const variant of [{missingReceipt:true},{badReceipt:true}]) {
    const fixture=photoPortFixture(original,{directUpload:true,...variant});
    const port=storagePort.createDevelopmentPrivatePhotoPort(photoPortEnv(),fixture.client);
    const deps=checks([]);
    deps.decodeAndSanitize=pipeline.trustedImageDecoder;
    assert.equal(await privateWorker.processPrivatePhotoJob(
      {photoId:fixture.photoId,originalSha256:fixture.sha,declaredMime:"image/png"},
      port,deps,"offline-fixture"),"quarantined");
    assert.equal(fixture.getState(),"quarantined");
    assert.ok(!fixture.calls.some(x=>x.includes("upload:ctg-fan-photo-safe-previews")));
    assert.ok(!fixture.calls.some(x=>x.includes("rpc:ctg_pilot_promote")));
  }
});
test("private Supabase adapter deletes preview and quarantines if DB promotion refuses", async () => {
  const sharp=require("sharp");
  const original=await sharp({create:{width:14,height:14,channels:3,background:"orange"}}).png().toBuffer();
  const fixture=photoPortFixture(original,{allowPromotion:false});
  const port=storagePort.createDevelopmentPrivatePhotoPort(photoPortEnv(),fixture.client);
  const deps=checks([]);
  deps.decodeAndSanitize=pipeline.trustedImageDecoder;
  assert.equal(await privateWorker.processPrivatePhotoJob(
    {photoId:fixture.photoId,originalSha256:fixture.sha,declaredMime:"image/png"},
    port,deps,"offline-fixture"),"quarantined");
  assert.equal(fixture.getState(),"quarantined");
  assert.equal(fixture.objects.size,0);
  assert.ok(fixture.calls.includes("remove:ctg-fan-photo-safe-previews"));
  assert.equal(fixture.calls.at(-1),"quarantine");
});
test("private Supabase adapter blocks injected object paths before downloading", async () => {
  const sharp=require("sharp");
  const original=await sharp({create:{width:9,height:9,channels:3,background:"purple"}}).png().toBuffer();
  const fixture=photoPortFixture(original,{badObjectPath:true});
  const port=storagePort.createDevelopmentPrivatePhotoPort(photoPortEnv(),fixture.client);
  const deps=checks([]);
  deps.decodeAndSanitize=pipeline.trustedImageDecoder;
  assert.equal(await privateWorker.processPrivatePhotoJob(
    {photoId:fixture.photoId,originalSha256:fixture.sha,declaredMime:"image/png"},
    port,deps,"offline-fixture"),"quarantined");
  assert.ok(!fixture.calls.some(x=>x.startsWith("download:")));
  assert.equal(fixture.getState(),"quarantined");
});


const launch = load("photo-launch-policy");
const controlledSettings = { mode: "controlled", paused: false, weeklyLimit: 3, maxPerSubmission: 3 };
const permittedIntake = (overrides = {}) => ({
  settings: controlledSettings,
  verifiedEmail: true,
  safetyWorkerReady: true,
  abuseChecksPassed: true,
  currentSevenDayPhotoCount: 0,
  requestedPhotoCount: 1,
  ...overrides,
});
test("new photo settings start with uploads paused", () => {
  assert.equal(launch.DEFAULT_PHOTO_LAUNCH_SETTINGS.paused, true);
  assert.equal(launch.evaluatePhotoIntakeGate(permittedIntake({
    settings: launch.DEFAULT_PHOTO_LAUNCH_SETTINGS
  })).reason, "paused");
});
test("controlled mode enforces 3 photos per rolling 7 days", () => {
  assert.equal(launch.evaluatePhotoIntakeGate(permittedIntake({
    currentSevenDayPhotoCount: 2, requestedPhotoCount: 1
  })).allowed, true);
  assert.equal(launch.evaluatePhotoIntakeGate(permittedIntake({
    currentSevenDayPhotoCount: 2, requestedPhotoCount: 2
  })).reason, "weekly_limit");
});
test("open mode removes only weekly quota, not other safety rules", () => {
  const open = { ...controlledSettings, mode: "open" };
  assert.equal(launch.evaluatePhotoIntakeGate(permittedIntake({
    settings: open, currentSevenDayPhotoCount: 400, requestedPhotoCount: 3
  })).allowed, true);
  assert.equal(launch.evaluatePhotoIntakeGate(permittedIntake({
    settings: open, currentSevenDayPhotoCount: 400, requestedPhotoCount: 4
  })).reason, "invalid_count");
  for (const [change,reason] of [
    [{verifiedEmail: false}, "verification_required"],
    [{safetyWorkerReady: false}, "safety_unavailable"],
    [{abuseChecksPassed: false}, "abuse_blocked"],
    [{settings: {...open,paused:true}}, "paused"]
  ]) assert.equal(launch.evaluatePhotoIntakeGate(permittedIntake(change)).reason, reason);
});
test("missing settings, altered quota, and forged values fail closed", () => {
  for (const settings of [undefined,{},{
    ...controlledSettings, weeklyLimit: 999
  },{ ...controlledSettings, maxPerSubmission: 400 }]) {
    assert.equal(launch.evaluatePhotoIntakeGate(permittedIntake({settings})).allowed,false);
  }
  assert.equal(launch.evaluatePhotoIntakeGate(permittedIntake({
    currentSevenDayPhotoCount: Number.NaN
  })).reason,"invalid_count");
});
