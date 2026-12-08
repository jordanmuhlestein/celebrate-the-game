/* eslint-disable @typescript-eslint/no-require-imports -- Development-only isolated Node utility. */
"use strict";

/**
 * Synthetic-only Storage/ClamAV integration probe.
 * NO user images. NO public URLs. NO approval, publication or DB mutations.
 * Refuses production URLs and any enabled photo intake.
 *
 * Actual use requires:
 *  CTG_PHOTO_STORAGE_SMOKE_CONFIRM=DEV_SYNTHETIC_ONLY
 *  CTG_CONTRIBUTE_DB_URL=https://wkgyajmdxygnbfwxdgrz.supabase.co
 *  CTG_CONTRIBUTE_DB_SECRET_KEY=<developer's scoped dev key>
 *  CTG_PHOTO_UPLOADS_ENABLED=0
 *  CTG_CLAMD_SOCKET=/private/clamd.sock
 * It will be run only on an approved trusted development machine/host.
 */
const { randomUUID, createHash, timingSafeEqual } = require("node:crypto");
const path = require("node:path");
const fs = require("node:fs");
const vm = require("node:vm");

const DEV_URL = "https://wkgyajmdxygnbfwxdgrz.supabase.co";
const QUARANTINE = "ctg-fan-photo-quarantine";
const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const PNG_MAGIC = Buffer.from([137,80,78,71,13,10,26,10]);

function resolveDevSecret(env,readSecret=fs.readFileSync) {
  if (env.CTG_CONTRIBUTE_DB_SECRET_FILE) {
    if (env.CTG_CONTRIBUTE_DB_SECRET_FILE !== "/run/secrets/ctg_dev_key" ||
        env.CTG_CONTRIBUTE_DB_SECRET_KEY) {
      throw new Error("The private development credential source is ambiguous.");
    }
    const secret=String(readSecret("/run/secrets/ctg_dev_key","utf8")).trim();
    if(secret.length<30)throw new Error("Development credential file is incomplete.");
    return secret;
  }
  return env.CTG_CONTRIBUTE_DB_SECRET_KEY;
}
function assertDevSmokeEnvironment(env) {
  if(env.CTG_PHOTO_STORAGE_SMOKE_CONFIRM !== "DEV_SYNTHETIC_ONLY" ||
     env.CTG_CONTRIBUTE_DB_URL !== DEV_URL ||
     typeof env.CTG_CONTRIBUTE_DB_SECRET_KEY !== "string" ||
     env.CTG_CONTRIBUTE_DB_SECRET_KEY.length < 30 ||
     env.CTG_PHOTO_UPLOADS_ENABLED !== "0" ||
     env.CTG_EDITOR_PHOTO_REVIEW_ENABLED === "1" ||
     env.CTG_PHOTO_LAUNCH_READY === "1" ||
     env.CTG_PHOTO_EMAIL_VERIFICATION_ENABLED === "1") {
    throw new Error("Synthetic-only development Storage probe is locked.");
  }
  if(typeof env.CTG_CLAMD_SOCKET !== "string" ||
     !/^\/[a-zA-Z0-9_./-]{1,120}$/.test(env.CTG_CLAMD_SOCKET) ||
     env.CTG_CLAMD_SOCKET.includes("..")) {
    throw new Error("A private Unix ClamAV socket must be configured.");
  }
}
function syntheticQuarantinePath(submissionId,photoId) {
  if(!UUID.test(submissionId) || !UUID.test(photoId))
    throw new Error("Synthetic Storage identifiers are invalid.");
  return `quarantine/${submissionId}/${photoId}.png`;
}
function sha256(buffer) {
  return createHash("sha256").update(buffer).digest();
}
function assertExactBytes(actual,expected) {
  if(!Buffer.isBuffer(actual) || !Buffer.isBuffer(expected) ||
      actual.byteLength!==expected.byteLength ||
      !timingSafeEqual(sha256(actual),sha256(expected))) {
    throw new Error("Private Storage readback does not match synthetic upload.");
  }
}
function assertPNG(bytes) {
  if(!Buffer.isBuffer(bytes)||bytes.length<PNG_MAGIC.length||
     bytes.length>MAX_PHOTO_BYTES||
     !bytes.subarray(0,8).equals(PNG_MAGIC)) {
    throw new Error("Test fixture is not a small generated PNG.");
  }
}

/**
 * The caller injects a privileged service client and an isolated real scanner.
 * It must NOT be called with production credentials or actual user content.
 * Every object is created in a fresh random path then removed, even on failure.
 */
async function runSyntheticDevStorageSmoke({
  env,client,createGeneratedPng,checkClamd,scanOriginal,
  makeUUID=randomUUID,logger=()=>{},
}) {
  assertDevSmokeEnvironment(env);
  if(!client?.storage?.from || !client?.from ||
     typeof createGeneratedPng!=="function" ||
     typeof checkClamd!=="function" || typeof scanOriginal!=="function") {
    throw new Error("Synthetic-only smoke dependencies are missing.");
  }
  // Refuse even to write if the actual daemon has stale signatures.
  const scannerHealth=await checkClamd();
  if(!scannerHealth || !Number.isSafeInteger(scannerHealth.databaseVersion) ||
     scannerHealth.databaseVersion<1 ||
     typeof scannerHealth.signaturesPublishedAt!=="string") {
    throw new Error("Real ClamAV signature-readiness proof is missing.");
  }
  // Check the *actual development DB state*, not just the caller's
  // environment. This prevents a rehearsal from running while the founder
  // has opened photo intake through the dashboard.
  const {data:settings,error:settingsError}=await client
    .from("ctg_photo_launch_settings")
    .select("mode,paused,weekly_limit,max_per_submission")
    .eq("id",1).single();
  if(settingsError || !settings || settings.mode!=="controlled" ||
      settings.paused!==true || settings.weekly_limit!==3 ||
      settings.max_per_submission!==3) {
    throw new Error("Development database photo intake is not paused and controlled.");
  }
  const {data:bucket,error:bucketError}=await client.storage.getBucket(QUARANTINE);
  if(bucketError || !bucket || bucket.public!==false ||
     Number(bucket.file_size_limit)!==MAX_PHOTO_BYTES ||
     !Array.isArray(bucket.allowed_mime_types) ||
     !bucket.allowed_mime_types.includes("image/png")) {
    throw new Error("Private development quarantine bucket is not correctly configured.");
  }
  const original=await createGeneratedPng();
  assertPNG(original);
  const uploadPath=syntheticQuarantinePath(makeUUID(),makeUUID());
  const store=client.storage.from(QUARANTINE);
  let attempted=false;
  let outcomeError=null;
  try{
    attempted=true;
    const {error:uploadError}=await store.upload(uploadPath,original,{
      contentType:"image/png",upsert:false,cacheControl:"0",
    });
    if(uploadError)throw new Error("Synthetic upload to private Storage failed.");
    const {data:downloaded,error:downloadError}=await store.download(uploadPath);
    if(downloadError||!downloaded)
      throw new Error("The synthetic private object could not be read back.");
    const readback=Buffer.from(await downloaded.arrayBuffer());
    assertExactBytes(readback,original);
    assertPNG(readback);
    const verdict=await scanOriginal(readback);
    if(verdict!=="clean")
      throw new Error("Real malware scanner did not clear the generated PNG.");
    logger("PASS: generated PNG transferred into and read from private development Storage.");
    logger("PASS: readback SHA-256 matched the original and genuine ClamAV returned clean.");
  }catch(error){
    outcomeError=error;
  }finally{
    if(attempted){
      let cleanupError=null;
      try{
        // This always removes just the two newly generated UUID path segments.
        const {error:removeError}=await store.remove([uploadPath]);
        if(removeError)throw new Error("Synthetic object deletion failed.");
        const {data:after,error:missing}=await store.download(uploadPath);
        if(after || !missing)throw new Error("Synthetic object still exists after cleanup.");
        logger("PASS: synthetic private object was deleted.");
      }catch(error){
        cleanupError=error;
      }
      if(cleanupError) {
        // Prefer reporting any failed cleanup over reporting scan success.
        throw new Error(
          "Synthetic probe cleanup could not be verified. " +
          "A generated test object may remain at " + QUARANTINE + "/" + uploadPath +
          ". Inspect private development Storage and delete ONLY this synthetic path.",{
          cause:cleanupError,
        });
      }
    }
  }
  if(outcomeError)throw outcomeError;
  return Object.freeze({
    verified:true,privateBucket:true,
    bytes:original.byteLength,
    scannerEngine:scannerHealth.engine,
    databaseVersion:scannerHealth.databaseVersion,
    cleanupVerified:true,
  });
}

/** Import production TS adapters in a trusted development process without
 * adding a runtime loader or compiling user-provided images. */
function loadProductionAdapter(name,dependencies) {
  const sourcePath=path.resolve(__dirname,"../lib/contributions",name+".ts");
  const ts=require("typescript");
  const compiled=ts.transpileModule(fs.readFileSync(sourcePath,"utf8"),{
    compilerOptions:{
      module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,
    },
  }).outputText;
  const mod={exports:{}};
  vm.runInThisContext("(function(require,module,exports){"+compiled+"\n})",
    {filename:sourcePath})((id)=>{
    if(id==="server-only")return {};
    if(Object.prototype.hasOwnProperty.call(dependencies,id))
      return dependencies[id];
    return require(id);
  },mod,mod.exports);
  return mod.exports;
}
async function main() {
  const env={...process.env};
  // Validate all nonsecret gates BEFORE opening a credential file. Credentials
  // are mounted in /run/secrets only for this ephemeral Docker test container.
  if(env.CTG_CONTRIBUTE_DB_SECRET_FILE){
    assertDevSmokeEnvironment({...env,
      CTG_CONTRIBUTE_DB_SECRET_KEY:"placeholder-private-development-only-000"});
    env.CTG_CONTRIBUTE_DB_SECRET_KEY=resolveDevSecret(env);
  }
  assertDevSmokeEnvironment(env);
  // Credential is read only in process memory. NEVER log it or write .env.
  const {createClient}=require("@supabase/supabase-js");
  const sharp=require("sharp");
  const client=createClient(DEV_URL,env.CTG_CONTRIBUTE_DB_SECRET_KEY,{
    auth:{persistSession:false,autoRefreshToken:false},
  });
  const health=loadProductionAdapter("photo-clamav-health",{});
  const scanner=loadProductionAdapter("photo-clamav-scanner",{
    "./photo-safety":{CTG_PHOTO_MAX_BYTES:MAX_PHOTO_BYTES},
  });
  const result=await runSyntheticDevStorageSmoke({
    env,client,
    createGeneratedPng:()=>sharp({create:{
      width:16,height:16,channels:3,background:"#184a50",
    }}).png().toBuffer(),
    checkClamd:()=>health.requireFreshClamd(env.CTG_CLAMD_SOCKET,{
      maxSignatureAgeHours:96,
    }),
    scanOriginal:scanner.createIsolatedClamdScanner(env.CTG_CLAMD_SOCKET),
    logger:message=>console.log(message),
  });
  console.log("PASS: dev-only integration complete. No contributor images or DB photo records were used.");
  console.log("Scanner engine:",result.scannerEngine,
    "signature database version:",result.databaseVersion);
}
if(require.main===module){
  main().catch(error=>{
    console.error("FAIL: synthetic private Storage integration:",error.message);
    process.exitCode=1;
  });
}
module.exports={
  DEV_URL,QUARANTINE,resolveDevSecret,assertDevSmokeEnvironment,
  syntheticQuarantinePath,runSyntheticDevStorageSmoke,
};
