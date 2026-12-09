/* eslint-disable @typescript-eslint/no-require-imports -- isolated Node test harness */
"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const path=require("node:path");
const crypto=require("node:crypto");
const ts=require("typescript");
const sharp=require("sharp");
const cryptoSha=bytes=>crypto.createHash("sha256").update(bytes).digest("hex");
const uuid="01111111-1111-4111-8111-111111111111";
const submissionId="02222222-2222-4222-8222-222222222222";
const fullPath=`quarantine/${submissionId}/${uuid}.png`;
const health=Object.freeze({
  engine:"1.4.3",databaseVersion:27901,
  signaturesPublishedAt:"2026-12-08T10:00:00.000Z",
  checkedAt:"2026-12-08T18:00:00.000Z",
  maxSignatureAgeHours:96,
});

function loadTs(relative,overrides){
  const filename=path.join(__dirname,"../lib/contributions",relative);
  const output=ts.transpileModule(fs.readFileSync(filename,"utf8"),{
    compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},
  }).outputText;
  const m={exports:{}};
  const resolver=id=>id==="server-only"?{}:id in overrides?overrides[id]:require(id);
  vm.runInThisContext("(function(require,module,exports){"+output+"\n})",
    {filename})(resolver,m,m.exports);
  return m.exports;
}
const validator={
  inspectPhotoBytes(bytes,declared){
    if(declared!=="image/png" || !Buffer.isBuffer(bytes)||
       !bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))){
      throw Error("Invalid PNG signature");
    }
    if(bytes.length>10*1024*1024)throw Error("Oversized photo");
    return {mime:"image/png",size:bytes.length,sha256:cryptoSha(bytes)};
  },
};
const stage=loadTs("photo-malware-stage.ts",{
  "./photo-file-validation":validator,
  "./photo-clamav-scanner":{createIsolatedClamdScanner:()=>async()=>"clean"},
  "./photo-clamav-health":{requireFreshClamd:async()=>health},
});
const benign=()=>sharp({create:{
  width:8,height:8,channels:3,background:"#234f61",
}}).png().toBuffer();

test("malware-only stage records clean evidence without creating any safe derivative or edit approval",async()=>{
  const image=await benign(), calls=[];
  const port={
    async readQuarantinedOriginal(id){
      calls.push("read");assert.equal(id,uuid);
      return {original:image,expectedSha256:cryptoSha(image),mimeType:"image/png"};
    },
    async recordMalwareReceipt(receipt){calls.push("record");
      assert.equal(receipt.photoId,uuid);
      assert.equal(receipt.verdict,"clean");
      assert.equal(receipt.originalSha256,cryptoSha(image));
      assert.deepEqual(receipt.scanner,health);return true;
    },
  };
  const scanner={
    async checkDaemon(){calls.push("health");return health;},
    async scanOriginal(bytes){calls.push("scan");assert.deepEqual(bytes,image);return "clean";},
  };
  assert.equal(await stage.runTechnicalMalwareStage(uuid,port,scanner),"malware_clean_held");
  assert.deepEqual(calls,["health","read","scan","record"]);
  assert.equal("publish" in port,false);
  assert.equal("createSafePreview" in port,false);
});
test("blocked malware marks hold without any preview/publication capability",async()=>{
  const image=await benign(),verdicts=[];
  const port={
    readQuarantinedOriginal:async()=>({
      original:image,expectedSha256:cryptoSha(image),mimeType:"image/png",
    }),
    recordMalwareReceipt:async receipt=>{verdicts.push(receipt.verdict);return true;},
  };
  assert.equal(await stage.runTechnicalMalwareStage(uuid,port,{
    checkDaemon:async()=>health,scanOriginal:async()=>"blocked",
  }),"malware_blocked_held");
  assert.deepEqual(verdicts,["blocked"]);
});
test("scanner unavailable must not read quarantined original",async()=>{
  const calls=[];
  await assert.rejects(stage.runTechnicalMalwareStage(uuid,{
    readQuarantinedOriginal:async()=>{calls.push("read");throw Error("must not read");},
    recordMalwareReceipt:async()=>{calls.push("record");return true;},
  },{
    checkDaemon:async()=>{throw Error("stale signatures");},
    scanOriginal:async()=>{calls.push("scan");return "clean";},
  }),/stale signatures/);
  assert.deepEqual(calls,[]);
});
test("wrong digest prevents scanning and receipt recording",async()=>{
  const image=await benign(),calls=[];
  await assert.rejects(stage.runTechnicalMalwareStage(uuid,{
    readQuarantinedOriginal:async()=>({
      original:image,expectedSha256:"f".repeat(64),mimeType:"image/png",
    }),
    recordMalwareReceipt:async()=>{calls.push("record");return true;},
  },{
    checkDaemon:async()=>health,
    scanOriginal:async()=>{calls.push("scan");return "clean";},
  }),/do not match/);
  assert.deepEqual(calls,[]);
});
test("unrecognized scanner output or denied database record cannot signal success",async()=>{
  const image=await benign(),input={
    readQuarantinedOriginal:async()=>({
      original:image,expectedSha256:cryptoSha(image),mimeType:"image/png",
    }),
    recordMalwareReceipt:async()=>false,
  };
  await assert.rejects(stage.runTechnicalMalwareStage(uuid,input,{
    checkDaemon:async()=>health,scanOriginal:async()=>"clean",
  }),/not recorded/);
  await assert.rejects(stage.runTechnicalMalwareStage(uuid,input,{
    checkDaemon:async()=>health,scanOriginal:async()=>"unknown",
  }),/supported/);
  await assert.rejects(stage.runTechnicalMalwareStage("bad-id",input,{
    checkDaemon:async()=>health,scanOriginal:async()=>"clean",
  }),/Invalid private/);
});
test("development DB malware port requires isolated project, secret and independent flag",()=>{
  const fakeStage={};
  const port=loadTs("photo-malware-port.ts",{
    "@supabase/supabase-js":{createClient:()=>{throw Error("Must not connect");}},
    "./photo-malware-stage":fakeStage,
  });
  assert.throws(()=>port.createDevelopmentMalwarePort({}),/disabled/);
  const env={
    CTG_PHOTO_TECHNICAL_STAGE_ENABLED:"1",
    CTG_PHOTO_UPLOADS_ENABLED:"0",
    CTG_CONTRIBUTE_DB_URL:"https://wkgyajmdxygnbfwxdgrz.supabase.co",
    CTG_CONTRIBUTE_DB_SECRET_KEY:"test-key-no-real-access-padding-000000000",
  };
  assert.throws(()=>port.createDevelopmentMalwarePort({
    ...env,CTG_CONTRIBUTE_DB_URL:"https://uvyojkqnuaxxellhomsp.supabase.co",
  }),/disabled/);
  assert.throws(()=>port.createDevelopmentMalwarePort({
    ...env,CTG_PHOTO_UPLOADS_ENABLED:"1",
  }),/disabled/);

  const approved={
    ...env,CTG_PHOTO_UPLOADS_ENABLED:"1",
    CTG_PHOTO_LAUNCH_READY:"1",
    CTG_PHOTO_PRIVATE_WORKER_VERIFIED:"1",
    CTG_PHOTO_MALWARE_WORKER_VERIFIED:"1",
    CTG_PHOTO_CONTENT_SCREENING_VERIFIED:"1",
    CTG_PHOTO_MANUAL_SAFETY_PROTOCOL_APPROVED:"1",
    CTG_PHOTO_REPORTING_PROCEDURE_APPROVED:"1",
    CTG_PHOTO_ABUSE_CONTROLS_VERIFIED:"1",
    CTG_PHOTO_QUARANTINE_RETENTION_VERIFIED:"1",
  };
  assert.throws(()=>port.createDevelopmentMalwarePort({
    ...approved,CTG_PHOTO_REPORTING_PROCEDURE_APPROVED:"0",
  }),/disabled/);
  const inertDb={};
  const staged=port.createDevelopmentMalwarePort(approved,inertDb);
  assert.equal(typeof staged.readQuarantinedOriginal,"function");
  assert.equal(typeof staged.recordMalwareReceipt,"function");
  assert.equal("publish" in staged,false);
});
