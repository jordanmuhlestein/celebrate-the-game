/* eslint-disable @typescript-eslint/no-require-imports -- isolated founder API regression */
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
const existingEnv={...process.env};
const state={tasks:[],ok:false,queries:0,rpcs:0,arguments:null};

function load(relative,overrides) {
  const filename=path.resolve(root,relative);
  const js=ts.transpileModule(fs.readFileSync(filename,"utf8"),{
    compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},
    fileName:filename,
  }).outputText;
  const m=new Module(filename,module);m.filename=filename;
  m.paths=Module._nodeModulePaths(path.dirname(filename));
  const fallback=m.require.bind(m);
  m.require=name=>name in overrides?overrides[name]:fallback(name);
  m._compile(js,filename);
  return m.exports;
}
function initialize() {
  Object.assign(process.env,{
    CTG_CONTRIBUTOR_PILOT_ENABLED:"1",
    CTG_CONTRIBUTOR_TARGET:"development",
    NEXT_PUBLIC_CTG_DEV_SUPABASE_URL:"https://wkgyajmdxygnbfwxdgrz.supabase.co",
    CTG_CONTRIBUTOR_DEV_SERVICE_ROLE_KEY:"offline-fake-dev-service-key",
    NEXT_PUBLIC_CTG_DEV_SUPABASE_ANON_KEY:"offline-fake-dev-publishable-key",
    CTG_CONTRIBUTOR_EDITOR_IDS:"mock-founder-id",
    VERCEL_ENV:"preview",
    CTG_EDITOR_PRODUCTION_ENABLED:"0",
    CTG_CONTRIBUTOR_PILOT_ORIGIN:origin,
    CTG_CONTRIBUTOR_EDITOR_ORIGIN:"",
    CTG_PREVIEW_FIXTURES:"0",
    NEXT_PUBLIC_CTG_FIXTURE_MODE:"0",
    CTG_CONTRIBUTOR_PHOTOS_ENABLED:"0",
    NEXT_PUBLIC_CTG_PILOT_PHOTOS:"0",
    CTG_EDITOR_PHOTO_RETRACTIONS_ENABLED:"0",
  });
  state.tasks=[];state.ok=false;state.queries=0;state.rpcs=0;state.arguments=null;
}
const query={
  select(){return this;},order(){return this;},
  async limit(){return {data:state.tasks,error:null};},
};
const supabase={
  createClient:()=>({
    auth:{getUser:async token=>{
      const user=token==="founder-token"?{
        id:"mock-founder-id",email:"founder@example.invalid",
        email_confirmed_at:"2026-12-08",identities:[{provider:"google"}],
      }:null;
      return {data:{user},error:user?null:Error("not allowed")};
    }},
    from:table=>{
      state.queries++;
      assert.equal(table,"ctg_photo_retraction_tasks");
      return query;
    },
    rpc:async(name,args)=>{
      state.rpcs++;
      assert.equal(name,"ctg_photo_record_retraction_review");
      assert.equal(args.p_founder_id,"mock-founder-id");
      state.arguments=args;
      return {data:state.ok,error:null};
    },
  }),
};
function request(method="GET",body,token="founder-token",sameOrigin=true){
  return new Request(origin+"/api/editor/photo-retractions",{
    method,
    headers:{
      ...(token?{Authorization:"Bearer "+token}:{}),
      ...(method==="POST"?{
        Origin:sameOrigin?origin:"https://foreign.example",
        "Content-Type":"application/json",
      }:{}),
    },
    ...(method==="POST"?{body:JSON.stringify(body)}:{}),
  });
}
test("verified founder can privately audit only CTG-owned withdrawal tasks",async t=>{
  initialize();
  const server=load("lib/server.ts",{"@supabase/supabase-js":supabase});
  const route=load("app/api/editor/photo-retractions/route.ts",{
    "../../../../lib/server":server,
  });
  try{
    await t.test("authentication and independent feature switch protect list",async()=>{
      assert.equal((await route.GET(request("GET",null,null))).status,401);
      assert.equal((await route.GET(request())).status,503);
      assert.equal(state.queries,0);
    });
    process.env.CTG_EDITOR_PHOTO_RETRACTIONS_ENABLED="1";
    await t.test("metadata listing never contains an original image",async()=>{
      state.tasks=[{
        photo_id:photoId,channel:"ctg_website",
        created_at:"2026-12-08T20:00:00.000Z",
        status:"needs_ctg_audit",resolution:null,reviewed_at:null,
      }];
      const response=await route.GET(request());
      assert.equal(response.status,200);
      assert.equal(response.headers.get("cache-control"),"private, no-store");
      const data=await response.json();
      assert.equal(data.tasks.length,1);
      assert.equal(data.publication,false);
      for(const forbidden of ["original_filename","safe_derivative_path","email_digest","object_path"]){
        assert.equal(JSON.stringify(data).includes(forbidden),false);
      }
    });
    await t.test("forged founder or origin and unsupported actions are denied",async()=>{
      const body={photoId,channel:"ctg_website",resolution:"not_published",note:"None"};
      const start=state.rpcs;
      assert.equal((await route.POST(request("POST",body,null))).status,401);
      assert.equal((await route.POST(request("POST",body,"bad-token"))).status,401);
      assert.equal((await route.POST(request("POST",body,"founder-token",false))).status,403);
      assert.equal((await route.POST(request("POST",{...body,channel:"third_party"}))).status,400);
      assert.equal((await route.POST(request("POST",{...body,resolution:"publish"}))).status,400);
      assert.equal((await route.POST(request("POST",{...body,note:"x".repeat(1001)}))).status,400);
      assert.equal((await route.POST(request("POST",{...body,rawUrl:"unsafe"}))).status,400);
      assert.equal(state.rpcs,start);
    });
    await t.test("failed/mismatched task cannot be marked reviewed",async()=>{
      state.ok=false;
      const response=await route.POST(request("POST",{
        photoId,channel:"ctg_website",resolution:"not_published",note:"Checked",
      }));
      assert.equal(response.status,409);
    });
    await t.test("CTG-owned site/social review only records an audit, no deletion",async()=>{
      state.ok=true;
      const response=await route.POST(request("POST",{
        photoId,channel:"ctg_official_social",
        resolution:"removed_from_ctg_owned_channel",
        note:"CTG post removed manually",
      }));
      assert.equal(response.status,200);
      const body=await response.json();
      assert.equal(body.saved,true);
      assert.equal(body.publication,false);
      assert.equal(body.automatedRemoval,false);
      assert.equal(state.arguments.p_channel,"ctg_official_social");
    });
    process.env.CTG_EDITOR_PHOTO_RETRACTIONS_ENABLED="0";
    await t.test("disabled audits do not accept further founder edits",async()=>{
      assert.equal((await route.POST(request("POST",{
        photoId,channel:"ctg_website",resolution:"not_published",note:"",
      }))).status,503);
    });
  }finally{
    for(const key of Object.keys(process.env))
      if(!(key in existingEnv))delete process.env[key];
    Object.assign(process.env,existingEnv);
  }
});
