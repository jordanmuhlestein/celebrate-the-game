/* eslint-disable @typescript-eslint/no-require-imports -- Offline synthetic-only integration assertions */
"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const {
  DEV_URL,QUARANTINE,
  resolveDevSecret,assertDevSmokeEnvironment,syntheticQuarantinePath,
  runSyntheticDevStorageSmoke,
}=require("./photo-dev-storage-smoke.cjs");
const UUID_A="01111111-1111-4111-8111-111111111111";
const UUID_B="02222222-2222-4222-8222-222222222222";
const png=Buffer.from([137,80,78,71,13,10,26,10,0,0,0,0,1,2,3,4]);
const health={engine:"1.5.5",databaseVersion:28205,signaturesPublishedAt:"2026-12-08T16:40:00Z"};

function validEnv() {
  return {
    CTG_PHOTO_STORAGE_SMOKE_CONFIRM:"DEV_SYNTHETIC_ONLY",
    CTG_CONTRIBUTE_DB_URL:DEV_URL,
    CTG_CONTRIBUTE_DB_SECRET_KEY:"fake-dev-service-role-no-network-padding-000",
    CTG_PHOTO_UPLOADS_ENABLED:"0",
    CTG_CLAMD_SOCKET:"/private/clamd.sock",
  };
}
function fixture(options={}) {
  const state={uploaded:null,removed:false,calls:[],verified:true};
  const client={
    from(table){
      state.calls.push("getLaunchSettings");
      assert.equal(table,"ctg_photo_launch_settings");
      return {
        select(columns){
          assert.equal(columns,"mode,paused,weekly_limit,max_per_submission");
          return this;
        },
        eq(field,value){
          assert.equal(field,"id");assert.equal(value,1);
          return this;
        },
        async single(){
          return {
            data:{
              mode:options.mode??"controlled",
              paused:options.paused??true,
              weekly_limit:options.weeklyLimit??3,
              max_per_submission:3,
            },
            error:options.settingError?new Error("fail"):null,
          };
        },
      };
    },
    storage:{
      async getBucket(bucket){
        state.calls.push("getBucket");
        assert.equal(bucket,QUARANTINE);
        return {
          data:{
            id:QUARANTINE,
            public:options.public??false,
            file_size_limit:options.sizeLimit??(10*1024*1024),
            allowed_mime_types:["image/jpeg","image/png","image/webp"],
          },
          error:null,
        };
      },
      from(bucket){
        assert.equal(bucket,QUARANTINE);
        return {
          async upload(filePath,bytes,opts){
            state.calls.push("upload");
            assert.equal(filePath,
              `quarantine/${UUID_A}/${UUID_B}.png`);
            assert.deepEqual(opts,{
              contentType:"image/png",upsert:false,cacheControl:"0",
            });
            if(options.uploadError)return {error:new Error("denied")};
            state.uploaded=Buffer.from(bytes);
            return {data:{path:filePath},error:null};
          },
          async download(filePath){
            state.calls.push("download");
            assert.equal(filePath,`quarantine/${UUID_A}/${UUID_B}.png`);
            if(!state.uploaded || state.removed)
              return {data:null,error:new Error("Object not found")};
            const payload=options.corruptReadback?
              Buffer.from([137,80,78,71,13,10,26,10,0,0,0,0,1,2,4,5]):
              state.uploaded;
            return {data:new Blob([payload]),error:null};
          },
          async remove(files){
            state.calls.push("remove");
            assert.deepEqual(files,[`quarantine/${UUID_A}/${UUID_B}.png`]);
            if(options.removeError)return {error:new Error("not allowed")};
            state.removed=true;
            return {data:[],error:null};
          },
        };
      },
    },
  };
  const events=[];
  const deps={
    env:validEnv(),
    client,
    createGeneratedPng:async()=>png,
    checkClamd:async()=>health,
    scanOriginal:async()=>{
      state.calls.push("scan");
      return options.scannerVerdict??"clean";
    },
    makeUUID:(()=>{let i=0;return ()=>[UUID_A,UUID_B][i++];})(),
    logger:msg=>events.push(msg),
  };
  return {state,deps,events};
}
test("synthetic script refuses wrong project, active intake, missing approval and absent daemon",()=>{
  const valid=validEnv();
  assert.doesNotThrow(()=>assertDevSmokeEnvironment(valid));
  const bad=[
    {...valid,CTG_PHOTO_STORAGE_SMOKE_CONFIRM:"1"},
    {...valid,CTG_CONTRIBUTE_DB_URL:"https://uvyojkqnuaxxellhomsp.supabase.co"},
    {...valid,CTG_PHOTO_UPLOADS_ENABLED:"1"},
    {...valid,CTG_EDITOR_PHOTO_REVIEW_ENABLED:"1"},
    {...valid,CTG_PHOTO_LAUNCH_READY:"1"},
    {...valid,CTG_PHOTO_EMAIL_VERIFICATION_ENABLED:"1"},
    {...valid,CTG_CONTRIBUTE_DB_SECRET_KEY:""},
    {...valid,CTG_CLAMD_SOCKET:"localhost:3310"},
  ];
  for(const env of bad)assert.throws(()=>assertDevSmokeEnvironment(env));
  assert.throws(()=>syntheticQuarantinePath("other",UUID_B));
});
test("generated PNG makes exact private Storage roundtrip, scans clean, and deletes itself",async()=>{
  const x=fixture();
  const outcome=await runSyntheticDevStorageSmoke(x.deps);
  assert.equal(outcome.verified,true);
  assert.equal(outcome.privateBucket,true);
  assert.equal(outcome.cleanupVerified,true);
  assert.deepEqual(x.state.calls,
    ["getLaunchSettings","getBucket","upload","download","scan","remove","download"]);
  assert.equal(x.state.removed,true);
  assert.equal(x.state.calls.filter(x=>x==="scan").length,1);
  assert.equal(x.events.length,3);
  assert.equal(JSON.stringify(outcome).includes(x.deps.env.CTG_CONTRIBUTE_DB_SECRET_KEY),false);
});
test("public quarantine bucket is rejected before any upload",async()=>{
  const x=fixture({public:true});
  await assert.rejects(runSyntheticDevStorageSmoke(x.deps),/not correctly configured/);
  assert.deepEqual(x.state.calls,["getLaunchSettings","getBucket"]);
});
test("incorrect bucket size is rejected",async()=>{
  const x=fixture({sizeLimit:123456});
  await assert.rejects(runSyntheticDevStorageSmoke(x.deps),/not correctly configured/);
  assert.deepEqual(x.state.calls,["getLaunchSettings","getBucket"]);
});
test("failed signature readiness never even requests storage bucket metadata",async()=>{
  const x=fixture();
  x.deps.checkClamd=async()=>{throw new Error("stale signatures");};
  await assert.rejects(runSyntheticDevStorageSmoke(x.deps),/stale signatures/);
  assert.deepEqual(x.state.calls,[]);
});
test("storage download mismatch blocks scanner, cleans just its synthetic object",async()=>{
  const x=fixture({corruptReadback:true});
  await assert.rejects(runSyntheticDevStorageSmoke(x.deps),/readback does not match/);
  assert.equal(x.state.calls.includes("scan"),false);
  assert.equal(x.state.removed,true);
});
test("malware detected or uncertain prevents success and still cleans object",async()=>{
  for(const scannerVerdict of ["blocked","unknown"]){
    const x=fixture({scannerVerdict});
    await assert.rejects(runSyntheticDevStorageSmoke(x.deps),/did not clear/);
    assert.equal(x.state.removed,true);
  }
});
test("upload denial attempts cleanup and never reports successful probe",async()=>{
  const x=fixture({uploadError:true});
  await assert.rejects(runSyntheticDevStorageSmoke(x.deps),/upload to private Storage failed/);
  assert.equal(x.state.removed,true);
});
test("cleanup failure must fail entire test even if scan was clean",async()=>{
  const x=fixture({removeError:true});
  await assert.rejects(runSyntheticDevStorageSmoke(x.deps),/cleanup could not be verified/);
});
test("invalid generated signature is rejected before any private object write",async()=>{
  const x=fixture();
  x.deps.createGeneratedPng=async()=>Buffer.from("not-a-photo");
  await assert.rejects(runSyntheticDevStorageSmoke(x.deps),/not a small generated PNG/);
  assert.deepEqual(x.state.calls,["getLaunchSettings","getBucket"]);
});
test("only generated PNG can be sent; helper does not create public URLs or mutate photo records",()=>{
  const source=require("node:fs").readFileSync(
    require("node:path").resolve(__dirname,"photo-dev-storage-smoke.cjs"),"utf8");
  for(const bad of [
    ".getPublicUrl(", ".createSignedUrl(", ".rpc(", ".from(\"ctg_photo_submissions\")",
    ".from(\"ctg_photo_upload_reservations\")", ".from(\"ctg_photo_license_acceptances\")",
  ])assert.equal(source.includes(bad),false,`Unexpected publication/DB operation: ${bad}`);
  assert.match(source,/client\.storage\.getBucket\(QUARANTINE\)/);
  assert.match(source,/store\.remove\(\[uploadPath\]\)/);
});

test("real DB launch setting refuses an unpaused launch even with a private bucket",async()=>{
  for(const options of [
    {paused:false},{mode:"open"},{weeklyLimit:30},{settingError:true},
  ]){
    const x=fixture(options);
    await assert.rejects(
      runSyntheticDevStorageSmoke(x.deps),
      /database photo intake is not paused/,
    );
    assert.deepEqual(x.state.calls,["getLaunchSettings"]);
  }
});
test("ephemeral Docker secrets stay out of image and process metadata",()=>{
  const env=validEnv();
  const fromFile={
    ...env,
    CTG_CONTRIBUTE_DB_SECRET_KEY:undefined,
    CTG_CONTRIBUTE_DB_SECRET_FILE:"/run/secrets/ctg_dev_key",
  };
  let reads=0;
  const result=resolveDevSecret(fromFile,(name,encoding)=>{
    reads++;
    assert.equal(name,"/run/secrets/ctg_dev_key");
    assert.equal(encoding,"utf8");
    return "test-service-key-only-in-memory-padding-000\n";
  });
  assert.equal(result,"test-service-key-only-in-memory-padding-000");
  assert.equal(reads,1);
  assert.throws(()=>resolveDevSecret({
    ...fromFile,CTG_CONTRIBUTE_DB_SECRET_FILE:"/tmp/any-secret",
  },()=>""),/ambiguous/);
  assert.throws(()=>resolveDevSecret({
    ...fromFile,CTG_CONTRIBUTE_DB_SECRET_KEY:"key-also-set",
  },()=>""),/ambiguous/);
  assert.throws(()=>resolveDevSecret(fromFile,()=>""),/incomplete/);
});
