/* eslint-disable @typescript-eslint/no-require-imports -- Offline TypeScript regression harness. */
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const ts=require("typescript");
const crypto=require("node:crypto");

const PHOTO_ID="01111111-1111-4111-8111-111111111111";
const SUBMISSION_ID="02222222-2222-4222-8222-222222222222";
const VISITOR="c".repeat(64),EMAIL="e".repeat(64),SESSION="h".repeat(64);
const JPEG=Buffer.from([255,216,255,224,0,0,0,0]);
const launchKeys=[
  "CTG_PHOTO_UPLOADS_ENABLED","CTG_PHOTO_LAUNCH_READY",
  "CTG_PHOTO_PRIVATE_WORKER_VERIFIED","CTG_PHOTO_MALWARE_WORKER_VERIFIED",
  "CTG_PHOTO_CONTENT_SCREENING_VERIFIED",
  "CTG_PHOTO_MANUAL_SAFETY_PROTOCOL_APPROVED",
  "CTG_PHOTO_REPORTING_PROCEDURE_APPROVED",
  "CTG_PHOTO_ABUSE_CONTROLS_VERIFIED",
  "CTG_PHOTO_QUARANTINE_RETENTION_VERIFIED",
];
class IntakeError extends Error {
  constructor(statusCode,message){super(message);this.statusCode=statusCode;}
}
const state={
  signed:0,aborted:0,completed:0,reserves:0,downloads:0,
  paused:false,denial:null,complete:true,readback:JPEG,receipt:null,
  signingError:false,reservation:null,
};
const consent={
  photoId:PHOTO_ID,permissionVersion:"ctg-photo-license-v3",
  photographerName:"Test Photographer",photographerCredit:"Test Photographer",
  creditPreference:"named",rightsDeclaration:"creator",
  writtenAuthorizationConfirmed:false,
  websiteEditorial:true,officialSocialMedia:true,
  identifiablePeople:false,identifiableChildren:false,
  consentAttested:true,
};
const pathFor=(submissionId,photoId)=>
  "quarantine/"+submissionId+"/"+photoId+".jpg";
const intentFor=(args)=>{
  if(args.permission?.consentAttested!==true || args.declaredMime!=="image/jpeg") {
    throw new Error("Invalid staged upload");
  }
  return {
    photoId:args.permission.photoId,submissionId:args.submissionId,
    privateObjectPath:pathFor(args.submissionId,args.permission.photoId),
    bucket:"ctg-fan-photo-quarantine",
    declaredMime:args.declaredMime,reportedSize:args.reportedSize,
    permission:args.permission,status:"awaiting_scan",
  };
};
const db={
  rpc:async(name,args)=>{
    if(name==="ctg_photo_reserve_upload"){
      state.reserves++;
      if(state.denial)return {data:{allowed:false,reason:state.denial},error:null};
      return {data:{allowed:true,photoId:args.p_photo_id,
        privateObjectPath:pathFor(args.p_submission_id,args.p_photo_id)},error:null};
    }
    if(name==="ctg_photo_abort_upload"){
      state.aborted++;return {data:true,error:null};
    }
    if(name==="ctg_photo_complete_upload"){
      state.completed++;state.receipt=args;
      return {data:state.complete,error:null};
    }
    throw Error("Unexpected RPC "+name);
  },
  from(name){
    let filters={};
    return {
      select(){return this;},
      eq(k,v){filters[k]=v;return this;},
      async single(){
        assert.equal(name,"ctg_photo_launch_settings");
        return {data:{paused:state.paused},error:null};
      },
      async maybeSingle(){
        assert.equal(name,"ctg_photo_upload_reservations");
        assert.equal(filters.session_digest,SESSION);
        return {data:{
          photo_id:PHOTO_ID,session_digest:SESSION,object_path:pathFor(SUBMISSION_ID,PHOTO_ID),
          submission_id:SUBMISSION_ID,
          declared_mime:"image/jpeg",declared_bytes:JPEG.length,
          state:"reserved",expires_at:new Date(Date.now()+100000).toISOString(),
          email_digest:EMAIL,consent,...state.reservation,
        },error:null};
      },
    };
  },
  storage:{
    from(bucket){
      assert.equal(bucket,"ctg-fan-photo-quarantine");
      return {
        async createSignedUploadUrl(path,opts){
          state.signed++;
          assert.equal(opts.upsert,false);
          assert.match(path,/^quarantine\/[0-9a-f-]+\/[0-9a-f-]+\.jpg$/);
          if(state.signingError)return {data:null,error:Error("Storage down")};
          return {data:{signedUrl:"https://example.supabase.co/storage/v1/object/upload/sign/ctg-fan-photo-quarantine/"+path+"?token=short",
            token:"short",path},error:null};
        },
        async download(objectPath) {
          state.downloads++;
          assert.equal(objectPath,pathFor(SUBMISSION_ID,PHOTO_ID));
          return {data:new Blob([state.readback]),error:null};
        },
      };
    },
  },
};
const localIntake={
  contributionDb:()=>db,
  IntakeError,
  visitorDigest:()=>VISITOR,
};
const verification={
  PHOTO_EMAIL_COOKIE:"ctg_photo_email_session",
  digestPhotoToken:()=>SESSION,
  validPhotoEmailSecret:()=>true,
  requirePhotoEmailConfig:()=>({intake:{rateSecret:"a".repeat(40)}}),
  requireVerifiedPhotoEmailSession:async()=>EMAIL,
};
const stubRights={
  PHOTO_PERMISSION_COPY:{
    copyright:"Copyright retained",requiredWebsite:"Site & social",
    ownership:"Owner",people:"People",withdrawal:"Withdrawal",
  },
  validatePhotoConsent:value=>value,
};
const fakePhotoSafety={
  CTG_PHOTO_BUCKET:"ctg-fan-photo-quarantine",
  CTG_PHOTO_MAX_BYTES:10*1024*1024,
};
const fileValidation={
  inspectPhotoBytes(bytes,mime){
    if(mime!=="image/jpeg" || bytes[0]!==255||bytes[1]!==216||bytes[2]!==255){
      throw Error("Bad image magic");
    }
    return {mime,sha256:crypto.createHash("sha256").update(bytes).digest("hex"),
      size:bytes.length};
  },
};
const filename=path.join(__dirname,"../lib/contributions/photo-direct-upload.ts");
const js=ts.transpileModule(fs.readFileSync(filename,"utf8"),{
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true},
}).outputText;
const m={exports:{}};
vm.runInThisContext("(function(require,module,exports){"+js+"\n})",{filename})(
  id=>{
    if(id==="server-only")return {};
    if(id==="@/lib/contributions/intake")return localIntake;
    if(id==="@/lib/contributions/photo-email-verification")return verification;
    if(id==="@/lib/contributions/photo-file-validation")return fileValidation;
    if(id==="@/lib/contributions/photo-permissions")return stubRights;
    if(id==="@/lib/contributions/photo-safety")return fakePhotoSafety;
    if(id==="@/lib/contributions/photo-upload-intent")return {
      preparePrivatePhotoIntent:intentFor,
    };
    return require(id);
  },m,m.exports);
const handler=m.exports;
const req={cookies:{get:()=>({value:"a".repeat(43)})}};
const payload=()=>({
  consent,mimeType:"image/jpeg",sizeBytes:JPEG.length,
  filename:"gameday.jpg",schoolName:"Brigham Young University",
  caption:"Fans walking to the stadium",
});
function reset(){
  Object.assign(state,{signed:0,aborted:0,completed:0,reserves:0,downloads:0,
    paused:false,denial:null,complete:true,readback:JPEG,receipt:null,signingError:false,reservation:null});
  for(const key of launchKeys) process.env[key]="1";
}
test("launch requires every independent safety and legal release approval",()=>{
  reset();
  handler.requirePhotoUploadReleaseGate();
  for(const key of launchKeys){
    delete process.env[key];
    assert.throws(()=>handler.requirePhotoUploadReleaseGate(),/not open/);
    process.env[key]="1";
  }
});
test("valid verified visitor receives only a signed private upload URL",async()=>{
  reset();
  const out=await handler.prepareSignedPhotoUpload(req,payload());
  assert.equal(out.photoId,PHOTO_ID);
  assert.equal(typeof out.signedUrl,"string");
  assert.equal("token" in out,false);
  assert.equal("path" in out,false);
  assert.equal(state.reserves,1);
  assert.equal(state.signed,1);
  assert.equal(state.completed,0);
  assert.equal(state.downloads,0);
});
test("incomplete per-photo consent and unsupported file types return 400 before reservation",async()=>{
  reset();
  for(const invalid of [
    {...payload(),consent:{...consent,consentAttested:false}},
    {...payload(),mimeType:"image/bmp"},
  ]) {
    await assert.rejects(handler.prepareSignedPhotoUpload(req,invalid),
      error=>error.statusCode===400);
  }
  assert.equal(state.reserves,0);
  assert.equal(state.signed,0);
});
test("B quota denial creates no Supabase upload grant",async()=>{
  reset();state.denial="weekly_limit";
  await assert.rejects(handler.prepareSignedPhotoUpload(req,payload()),
    error=>error.statusCode===429);
  assert.equal(state.signed,0);
  assert.equal(state.reserves,1);
});
test("founder pause between reservation and signing revokes proposed grant",async()=>{
  reset();state.paused=true;
  await assert.rejects(handler.prepareSignedPhotoUpload(req,payload()),
    error=>error.statusCode===503);
  assert.equal(state.signed,0);
  assert.equal(state.aborted,1);
});
test("storage failures abort reservations without returning a token",async()=>{
  reset();state.signingError=true;
  await assert.rejects(handler.prepareSignedPhotoUpload(req,payload()),
    error=>error.statusCode===503);
  assert.equal(state.aborted,1);
});
test("finalize verifies a privately stored object's actual fingerprint",async()=>{
  reset();
  const out=await handler.finalizePrivatePhotoUpload(req,{photoId:PHOTO_ID});
  assert.equal(out.photoId,PHOTO_ID);
  assert.equal(out.status,"awaiting_scan");
  assert.equal(state.downloads,1);
  assert.equal(state.completed,1);
  assert.equal(state.receipt.p_original_sha256,
    crypto.createHash("sha256").update(JPEG).digest("hex"));
  assert.equal(state.receipt.p_session_digest,SESSION);
  assert.equal(state.receipt.p_actual_bytes,JPEG.length);
});
test("no completion during emergency pause or invalid file readback",async()=>{
  reset();state.paused=true;
  await assert.rejects(handler.finalizePrivatePhotoUpload(req,{photoId:PHOTO_ID}),
    error=>error.statusCode===503);
  assert.equal(state.downloads,0);
  reset();state.readback=Buffer.from("not a valid image");
  await assert.rejects(handler.finalizePrivatePhotoUpload(req,{photoId:PHOTO_ID}),
    error=>error.statusCode===422);
  assert.equal(state.completed,0);
});
test("replaying a completed receipt returns its ID without another download or database write",async()=>{
  reset();
  state.reservation={state:"stored",received_sha256:"1".repeat(64)};
  assert.equal((await handler.finalizePrivatePhotoUpload(req,{photoId:PHOTO_ID})).photoId,PHOTO_ID);
  assert.equal(state.downloads,0);
  assert.equal(state.completed,0);
});
test("unrelated private paths, bad expiry and a different email fail before Storage readback",async()=>{
  for(const reservation of [
    {object_path:pathFor(SUBMISSION_ID,SUBMISSION_ID)},
    {expires_at:"invalid"},
    {email_digest:"f".repeat(64),state:"stored",received_sha256:"1".repeat(64)},
  ]){
    reset();state.reservation=reservation;
    await assert.rejects(handler.finalizePrivatePhotoUpload(req,{photoId:PHOTO_ID}),
      error=>error.statusCode===404 || error.statusCode===409);
    assert.equal(state.downloads,0);
    assert.equal(state.completed,0);
  }
});
test("unverified/forged photo IDs and missing approval cannot finalize",async()=>{
  reset();
  await assert.rejects(handler.finalizePrivatePhotoUpload(req,{photoId:"fake"}),
    error=>error.statusCode===400);
  assert.equal(state.downloads,0);
  delete process.env.CTG_PHOTO_MANUAL_SAFETY_PROTOCOL_APPROVED;
  await assert.rejects(handler.finalizePrivatePhotoUpload(req,{photoId:PHOTO_ID}),
    error=>error.statusCode===503);
  assert.equal(state.completed,0);
});
