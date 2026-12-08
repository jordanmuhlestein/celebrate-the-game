/* eslint-disable @typescript-eslint/no-require-imports -- Isolated offline Node test harness. */
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const ts=require("typescript");

class IntakeError extends Error {
  constructor(statusCode,message){super(message);this.statusCode=statusCode;}
}
const state={calls:[],sent:[],issue:null,consume:null,session:null};
const config={origin:"https://celebratethegame.org",rateSecret:"s".repeat(36)};
const db={
  rpc:async(name,args)=>{
    state.calls.push({name,args});
    if(name==="ctg_photo_email_issue")return {data:state.issue,error:null};
    if(name==="ctg_photo_email_consume")return {data:state.consume,error:null};
    throw Error("Unexpected RPC");
  },
  from(name){
    assert.equal(name,"ctg_photo_email_sessions");
    return {
      select(){return this;},
      eq(){return this;},
      gt(){return this;},
      is(){return this;},
      async maybeSingle(){return {data:state.session,error:null};},
    };
  },
};
const fakeIntake={
  IntakeError,
  requireIntakeConfiguration:()=>config,
  requireSameOrigin:()=>{},
  visitorDigest:()=> "f".repeat(64),
  contributionDb:()=>db,
};
const filename=path.join(__dirname,"../lib/contributions/photo-email-verification.ts");
const js=ts.transpileModule(fs.readFileSync(filename,"utf8"),{
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}
}).outputText;
const moduleRef={exports:{}};
vm.runInThisContext("(function(require,module,exports){" +js+"\n})",{filename})(
  (id)=>id==="server-only"?{}:id==="@/lib/contributions/intake"?fakeIntake:require(id),
  moduleRef,moduleRef.exports);
const email=moduleRef.exports;

const req=()=>({cookies:{get:()=>undefined}});
function reset(){
  state.calls=[];state.sent=[];state.issue=null;state.consume=null;state.session=null;
  process.env.CTG_PHOTO_EMAIL_VERIFICATION_ENABLED="1";
  process.env.CTG_EDITOR_RESEND_API_KEY="re_test-placeholder";
  process.env.CTG_EDITOR_EMAIL_FROM="cheers@celebratethegame.org";
}
test("canonical address identity avoids storing plaintext and catches bad input",()=>{
  reset();
  assert.equal(email.normalizePhotoEmail(" Fan@Example.ORG  "),"fan@example.org");
  const digest=email.digestPhotoEmail(" FAN@example.org ",config.rateSecret);
  assert.match(digest,/^[a-f0-9]{64}$/);
  assert.equal(digest,email.digestPhotoEmail("fan@example.org",config.rateSecret));
  assert.ok(!digest.includes("fan@example.org"));
  for(const value of ["bad","a@b","a@b.org\nBcc:bad@example.org", "",null]) {
    assert.throws(()=>email.normalizePhotoEmail(value));
  }
});
test("secret tokens use unpredictable 32 bytes and only digests are persisted",()=>{
  reset();
  const a=email.createPhotoEmailSecret(),b=email.createPhotoEmailSecret();
  assert.ok(email.validPhotoEmailSecret(a.token));
  assert.notEqual(a.token,b.token);
  assert.match(a.digest,/^[a-f0-9]{64}$/);
  assert.equal(a.digest,email.digestPhotoToken(a.token));
  assert.notEqual(a.token,a.digest);
  assert.throws(()=>email.digestPhotoToken("x"));
});
test("email verification is disabled without its own explicit feature flag",()=>{
  reset();delete process.env.CTG_PHOTO_EMAIL_VERIFICATION_ENABLED;
  assert.throws(()=>email.requirePhotoEmailConfig(req()),/not available/);
  assert.equal(state.calls.length,0);
});
test("throttled requests reveal no private recipient and send nothing",async()=>{
  reset();state.issue=null;
  const original=globalThis.fetch;globalThis.fetch=async()=>{throw Error("Must not send");};
  try{
    assert.equal(await email.issuePhotoEmailVerification(req(),"person@example.org"),false);
    assert.equal(state.calls.length,1);
    assert.equal(state.calls[0].name,"ctg_photo_email_issue");
    assert.match(state.calls[0].args.p_email_digest,/^[a-f0-9]{64}$/);
    assert.ok(!JSON.stringify(state.calls[0]).includes("person@example.org"));
  }finally{globalThis.fetch=original;}
});
test("eligible email sends a one-use fragment link via Resend without uploads",async()=>{
  reset();state.issue="03333333-3333-4333-8333-333333333333";
  const original=globalThis.fetch;
  globalThis.fetch=async(url,opts)=>{
    assert.equal(url,"https://api.resend.com/emails");
    assert.equal(opts.headers["Idempotency-Key"],"ctg-photo-email-"+state.issue);
    const mail=JSON.parse(opts.body);
    assert.deepEqual(mail.to,["person@example.org"]);
    assert.match(mail.text,/verify-photo-email#token=[A-Za-z0-9_-]{43}/);
    assert.doesNotMatch(mail.text,/verify-photo-email\?token=/);
    assert.match(mail.text,/No photograph has been submitted/);
    state.sent.push(mail);
    return {ok:true};
  };
  try{
    assert.equal(await email.issuePhotoEmailVerification(req(),"person@example.org"),true);
    assert.equal(state.sent.length,1);
    assert.equal(state.calls.length,1);
    assert.match(state.calls[0].args.p_token_digest,/^[a-f0-9]{64}$/);
    assert.ok(!state.sent[0].text.includes(state.calls[0].args.p_token_digest));
  }finally{globalThis.fetch=original;}
});
test("verification consumes a token once and returns a fresh session secret",async()=>{
  reset();
  const raw=email.createPhotoEmailSecret().token;
  state.consume=true;
  const session=await email.consumePhotoEmailVerification(req(),raw);
  assert.ok(email.validPhotoEmailSecret(session));
  assert.equal(state.calls[0].name,"ctg_photo_email_consume");
  assert.equal(state.calls[0].args.p_token_digest,email.digestPhotoToken(raw));
  assert.notEqual(session,raw);
  assert.notEqual(state.calls[0].args.p_session_digest,session);
  state.consume=false;
  await assert.rejects(email.consumePhotoEmailVerification(req(),raw),/expired or was already used/);
});
test("verified session needs server-side database proof",async()=>{
  reset();
  const token=email.createPhotoEmailSecret().token;
  const withCookie={cookies:{get:()=>({value:token})}};
  state.session={email_digest:"d".repeat(64)};
  assert.equal(await email.requireVerifiedPhotoEmailSession(withCookie),"d".repeat(64));
  state.session=null;
  await assert.rejects(email.requireVerifiedPhotoEmailSession(withCookie),/expired/);
  await assert.rejects(email.requireVerifiedPhotoEmailSession(req()),/Verify your email/);
});


test("an already-verified photographer can withdraw when email sending is temporarily unavailable",async()=>{
  reset();
  const token=email.createPhotoEmailSecret().token;
  state.session={email_digest:"d".repeat(64)};
  delete process.env.CTG_EDITOR_RESEND_API_KEY;
  delete process.env.CTG_EDITOR_EMAIL_FROM;
  const withCookie={cookies:{get:()=>({value:token})}};
  assert.equal(await email.requireVerifiedPhotoEmailSession(withCookie),"d".repeat(64));
  assert.throws(()=>email.requirePhotoEmailConfig(withCookie),/not yet configured/);
});
