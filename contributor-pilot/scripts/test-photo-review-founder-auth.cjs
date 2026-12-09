/* eslint-disable @typescript-eslint/no-require-imports -- Node CJS test harness for isolated TypeScript routes. */
"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const Module=require("node:module");
const ts=require("typescript");

const root=path.resolve(__dirname,"..");
const photoId="01111111-1111-4111-8111-111111111111";
const origin="https://preview.example.invalid";
const saved={...process.env};
const state={rows:[],approved:false,held:false,holdReason:null,previewPath:null,downloads:0,authCalls:0,rpcCalls:0};
const safePath="safe/"+photoId+"/cleared-preview.webp";
const webp=Buffer.from("RIFF1234WEBPVP8 ", "ascii");

function loadTS(relative,overrides){
  const filename=path.join(root,relative);
  const output=ts.transpileModule(fs.readFileSync(filename,"utf8"),{
    compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},
    fileName:filename,
  }).outputText;
  const instance=new Module(filename,module);
  instance.filename=filename;
  instance.paths=Module._nodeModulePaths(path.dirname(filename));
  const fallback=instance.require.bind(instance);
  instance.require=name=>(name in overrides?overrides[name]:fallback(name));
  instance._compile(output,filename);
  return instance.exports;
}
function configure(){
  Object.assign(process.env,{
    CTG_CONTRIBUTOR_PILOT_ENABLED:"1",
    CTG_CONTRIBUTOR_TARGET:"development",
    NEXT_PUBLIC_CTG_DEV_SUPABASE_URL:"https://wkgyajmdxygnbfwxdgrz.supabase.co",
    CTG_CONTRIBUTOR_DEV_SERVICE_ROLE_KEY:"offline-fake-service-role",
    NEXT_PUBLIC_CTG_DEV_SUPABASE_ANON_KEY:"offline-fake-public-key",
    CTG_CONTRIBUTOR_EDITOR_IDS:"mock-founder-id",
    VERCEL_ENV:"preview",
    CTG_EDITOR_PRODUCTION_ENABLED:"0",
    CTG_CONTRIBUTOR_PILOT_ORIGIN:origin,
    CTG_CONTRIBUTOR_EDITOR_ORIGIN:"",
    CTG_PREVIEW_FIXTURES:"0",
    NEXT_PUBLIC_CTG_FIXTURE_MODE:"0",
    CTG_CONTRIBUTOR_PHOTOS_ENABLED:"0",
    NEXT_PUBLIC_CTG_PILOT_PHOTOS:"0",
    CTG_EDITOR_PHOTO_REVIEW_ENABLED:"0",
  });
  state.rows=[];
  state.approved=false;
  state.held=false;
  state.holdReason=null;
  state.previewPath=null;
  state.downloads=0;
  state.authCalls=0;
  state.rpcCalls=0;
}
const query={
  select(){return this;},
  order(){return this;},
  async limit(){return {data:state.rows,error:null};},
  eq(){return this;},
  async maybeSingle(){
    return {data:state.previewPath?{photo_id:photoId,safe_derivative_path:state.previewPath}:null,error:null};
  },
};
const mockSupabase={
  createClient:()=>({
    auth:{getUser:async token=>{
      state.authCalls++;
      const user=token==="valid-founder"?{
        id:"mock-founder-id",email:"founder@example.invalid",
        email_confirmed_at:"2026-12-08",identities:[{provider:"google"}],
      }:null;
      return {data:{user},error:user?null:Error("not allowed")};
    }},
    from:name=>{
      assert.equal(name,"ctg_photo_founder_ready");
      return query;
    },
    rpc:async(name,args)=>{
      state.rpcCalls++;
      assert.equal(args.p_founder_id,"mock-founder-id");
      if(name==="ctg_photo_place_safety_hold"){
        state.holdReason=args.p_reason;
        return {data:state.held,error:null};
      }
      assert.equal(name,"ctg_photo_editorial_decide");
      return {data:state.approved,error:null};
    },
    storage:{
      from:bucket=>{
        assert.equal(bucket,"ctg-fan-photo-safe-previews",
          "Only sanitized private preview bucket may be downloaded");
        return {download:async path=>{
          state.downloads++;
          assert.equal(path,safePath);
          return {data:new Blob([webp],{type:"image/webp"}),error:null};
        }};
      },
    },
  }),
};
function get(url="/api/editor/photo-review",token="valid-founder"){
  const headers={};
  if(token)headers.authorization="Bearer "+token;
  return new Request(origin+url,{headers});
}
function post(body,token="valid-founder",correctOrigin=true,route="/api/editor/photo-review"){
  return new Request(origin+route,{
    method:"POST",
    headers:{"content-type":"application/json",
      ...(correctOrigin?{origin}:{}),
      ...(token?{authorization:"Bearer "+token}:{})},
    body:JSON.stringify(body),
  });
}
test("founder photo queue is disabled until independent release gate and never exposes original storage",async t=>{
  configure();
  const server=loadTS("lib/server.ts",{"@supabase/supabase-js":mockSupabase});
  const list=loadTS("app/api/editor/photo-review/route.ts",{"../../../../lib/server":server});
  const preview=loadTS("app/api/editor/photo-review/[photoId]/preview/route.ts",{
    "../../../../../../lib/server":server,
  });
  const hold=loadTS("app/api/editor/photo-hold/route.ts",{"../../../../lib/server":server});
  const getPreview=req=>preview.GET(req,{params:Promise.resolve({photoId})});
  try{
    await t.test("unauthorized visitors cannot see anything, even metadata",async()=>{
      const response=await list.GET(get(undefined,null));
      assert.equal(response.status,401);
      assert.equal(state.downloads,0);
      assert.equal(state.rpcCalls,0);
    });
    await t.test("disabled photo review returns 503 to a real founder",async()=>{
      const response=await list.GET(get());
      assert.equal(response.status,503);
      assert.equal(state.downloads,0);
    });
    process.env.CTG_EDITOR_PHOTO_REVIEW_ENABLED="1";
    await t.test("cleared queue lists metadata without private object paths",async()=>{
      state.rows=[{
        photo_id:photoId,school_name:"Test School",caption:"Test campus",
        editorial_status:"awaiting_review",
      }];
      const response=await list.GET(get());
      assert.equal(response.status,200);
      assert.equal(response.headers.get("cache-control"),"private, no-store");
      const json=await response.json();
      assert.equal(json.photos.length,1);
      assert.equal(json.publication,false);
      assert.equal(JSON.stringify(json).includes("safe_derivative_path"),false);
      assert.equal(JSON.stringify(json).includes("ctg-fan-photo-quarantine"),false);
    });
    await t.test("same-origin and real founder checks block forged decisions",async()=>{
      assert.equal((await list.POST(post({photoId,action:"approve_library",note:""},null))).status,401);
      assert.equal((await list.POST(post({photoId,action:"approve_library",note:""},"valid-founder",false))).status,403);
      assert.equal((await list.POST(post({photoId,action:"publish",note:""}))).status,400);
      assert.equal((await list.POST(post({photoId,action:"approve_library",note:"x".repeat(3100)}))).status,400);
      assert.equal(state.rpcCalls,0);
    });
    await t.test("uncleared photo cannot record approval; cleared decision is private-only",async()=>{
      state.approved=false;
      const denied=await list.POST(post({photoId,action:"approve_library",note:""}));
      assert.equal(denied.status,409);
      state.approved=true;
      const accepted=await list.POST(post({photoId,action:"approve_library",note:"Verified credit."}));
      assert.equal(accepted.status,200);
      const body=await accepted.json();
      assert.equal(body.publication,false);
      assert.equal(body.saved,true);
    });
    await t.test("protected preview refuses missing clearance without touching storage",async()=>{
      state.previewPath=null;state.downloads=0;
      assert.equal((await getPreview(get("/api/editor/photo-review/"+photoId+"/preview"))).status,404);
      assert.equal(state.downloads,0);
      assert.equal((await getPreview(get("/api/editor/photo-review/"+photoId+"/preview",null))).status,401);
      assert.equal(state.downloads,0);
    });
    await t.test("authorized founder receives only a no-store WebP from safe bucket",async()=>{
      state.previewPath=safePath;state.downloads=0;
      const response=await getPreview(get("/api/editor/photo-review/"+photoId+"/preview"));
      assert.equal(response.status,200);
      assert.equal(response.headers.get("content-type"),"image/webp");
      assert.equal(response.headers.get("cache-control"),"private, no-store");
      assert.equal(response.headers.get("cross-origin-resource-policy"),"same-origin");
      assert.equal(state.downloads,1);
      assert.deepEqual(Buffer.from(await response.arrayBuffer()),webp);
    });
    await t.test("review gate disables previews again without downloading",async()=>{
      process.env.CTG_EDITOR_PHOTO_REVIEW_ENABLED="0";
      const old=state.downloads;
      const response=await getPreview(get("/api/editor/photo-review/"+photoId+"/preview"));
      assert.equal(response.status,503);
      assert.equal(state.downloads,old);
    });
    await t.test("safety hold is still available when the photo review UI is disabled",async()=>{
      const url="/api/editor/photo-hold";
      const makeHold=(reason="privacy_concern",token="valid-founder",sameOrigin=true)=>
        post({photoId,reason},token,sameOrigin,url);
      const before=state.rpcCalls;
      assert.equal((await hold.POST(makeHold("privacy_concern",null))).status,401);
      assert.equal((await hold.POST(makeHold("privacy_concern","valid-founder",false))).status,403);
      assert.equal((await hold.POST(makeHold("release_hold"))).status,400);
      assert.equal((await hold.POST(post({photoId,reason:"privacy_concern",public:true},
        "valid-founder",true,url))).status,400);
      assert.equal(state.rpcCalls,before);
      state.held=false;
      assert.equal((await hold.POST(makeHold())).status,409);
      state.held=true;
      const accepted=await hold.POST(makeHold("content_safety_escalation"));
      assert.equal(accepted.status,200);
      assert.equal(accepted.headers.get("cache-control"),"private, no-store");
      const body=await accepted.json();
      assert.equal(body.held,true);
      assert.equal(body.publication,false);
      assert.equal(state.holdReason,"content_safety_escalation");
      assert.equal(state.downloads,1);
      assert.equal((await hold.GET()).status,405);
    });
  }finally{
    for(const key of Object.keys(process.env))if(!(key in saved))delete process.env[key];
    for(const [key,value] of Object.entries(saved))process.env[key]=value;
  }
});
