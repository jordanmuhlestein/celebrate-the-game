/* eslint-disable @typescript-eslint/no-require-imports -- Isolated offline TypeScript test harness */
"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const ts=require("typescript");

class IntakeError extends Error {
  constructor(statusCode,message){super(message);this.statusCode=statusCode;}
}
const id="01111111-1111-4111-8111-111111111111";
const session="b".repeat(64),email="c".repeat(64);
const cookieValue="a".repeat(43),origin="https://celebratethegame.org";
const state={calls:[],dbError:null,dbResult:false,authenticated:true};
const fakeIntake={
  IntakeError,
  requireIntakeConfiguration:()=>({origin,dbUrl:"https://wkgyajmdxygnbfwxdgrz.supabase.co"}),
  requireSameOrigin:req=>{
    if(req.headers.get("origin")!==origin)throw new IntakeError(403,"Wrong origin.");
  },
  contributionDb:()=>({
    rpc:async(name,args)=>{
      assert.equal(name,"ctg_photo_verified_withdraw");
      state.calls.push(args);
      return {data:state.dbResult,error:state.dbError};
    },
  }),
  failure:error=>Response.json({error:error.message||"Error"},{
    status:error instanceof IntakeError?error.statusCode:500,
  }),
  noStore:{"Cache-Control":"private, no-store"},
  readSmallJson:async req=>req.json(),
};
const fakeEmail={
  PHOTO_EMAIL_COOKIE:"ctg_photo_email_session",
  digestPhotoToken:()=>session,
  validPhotoEmailSecret:value=>typeof value==="string"&&value===cookieValue,
  requireVerifiedPhotoEmailSession:async()=>{
    if(!state.authenticated)throw new IntakeError(401,"Verify your email.");
    return email;
  },
};
function load(relative,overrides) {
  const filename=path.resolve(__dirname,"..",relative);
  const js=ts.transpileModule(fs.readFileSync(filename,"utf8"),{
    compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},
  }).outputText;
  const m={exports:{}};
  vm.runInThisContext("(function(require,module,exports){"+js+"\n})",{filename})(
    name=>name==="server-only"?{}:name in overrides?overrides[name]:require(name),
    m,m.exports);
  return m.exports;
}
const withdrawal=load("lib/contributions/photo-withdrawal.ts",{
  "@/lib/contributions/intake":fakeIntake,
  "@/lib/contributions/photo-email-verification":fakeEmail,
});
const route=load("app/api/contribute/photo/withdraw/route.ts",{
  "@/lib/contributions/intake":fakeIntake,
  "@/lib/contributions/photo-withdrawal":withdrawal,
});
const req=(body={photoId:id,reason:"Please stop using this photo"},options={})=>{
  const r=new Request(origin+"/api/contribute/photo/withdraw",{
    method:"POST",
    headers:{"Content-Type":"application/json",
      origin:options.badOrigin?"https://outside.example":origin},
    body:JSON.stringify(body),
  });
  r.cookies={get:()=>options.noCookie?undefined:{value:cookieValue}};
  return r;
};
function reset() {
  state.calls=[];state.dbError=null;state.dbResult=false;state.authenticated=true;
  process.env.CTG_PHOTO_WITHDRAWALS_ENABLED="1";
}
test("withdrawal is gated separately from public upload (public upload remains off)",async()=>{
  reset();
  process.env.CTG_PHOTO_UPLOADS_ENABLED="0";
  state.dbResult=true;
  const response=await route.POST(req());
  assert.equal(response.status,202);
  assert.equal(response.headers.get("Cache-Control"),"private, no-store");
  assert.equal((await response.json()).acknowledged,true);
  assert.equal(state.calls.length,1);
  assert.deepEqual(state.calls[0],{
    p_photo_id:id,
    p_session_digest:session,
    p_reason:"Please stop using this photo",
  });
  assert.ok(!JSON.stringify(state.calls).includes("@"+"example"));
});
test("unknown, other-owner and already-withdrawn responses are indistinguishable",async()=>{
  reset();
  const denied=await route.POST(req());
  state.dbResult=true;
  const allowed=await route.POST(req());
  assert.equal(denied.status,allowed.status);
  assert.deepEqual(await denied.json(),await allowed.json());
});
test("disabled withdrawal feature creates no DB calls",async()=>{
  reset();
  delete process.env.CTG_PHOTO_WITHDRAWALS_ENABLED;
  const response=await route.POST(req());
  assert.equal(response.status,503);
  assert.equal(state.calls.length,0);
});
test("same-origin proof and verified email are mandatory",async()=>{
  reset();
  assert.equal((await route.POST(req(undefined,{badOrigin:true}))).status,403);
  state.authenticated=false;
  assert.equal((await route.POST(req())).status,401);
  state.authenticated=true;
  assert.equal((await route.POST(req(undefined,{noCookie:true}))).status,401);
  assert.equal(state.calls.length,0);
});
test("malformed IDs, reasons and unexpected fields are rejected before DB calls",async()=>{
  reset();
  const cases=[
    {photoId:"not-a-photo"},
    {photoId:id,reason:"x".repeat(501)},
    {photoId:id,reason:"OK\nInjected"},
    {photoId:id,reason:32},
    {photoId:id,reason:"",email:"spoofed@example.org"},
  ];
  for(const body of cases)assert.equal((await route.POST(req(body))).status,400);
  assert.equal(state.calls.length,0);
});
test("backend failure does not claim successful withdrawal",async()=>{
  reset();
  state.dbError=new Error("database unavailable");
  const response=await route.POST(req());
  assert.equal(response.status,503);
  assert.equal((await response.json()).acknowledged,undefined);
});
test("no public GET route and no hidden publication or Storage functions",async()=>{
  reset();
  assert.equal((await route.GET()).status,405);
  const source=fs.readFileSync(path.resolve(__dirname,
    "../lib/contributions/photo-withdrawal.ts"),"utf8");
  for(const banned of [".getPublicUrl(", ".createSignedUrl(", ".download(", ".upload(",
    "p_founder_id:", ".delete(", ".remove("]) {
    assert.equal(source.includes(banned),false,"Unexpected operation: "+banned);
  }
});
