/* eslint-disable @typescript-eslint/no-require-imports */
"use strict";
const {spawn}=require("node:child_process");
const assert=require("node:assert/strict");
const path=require("node:path");
const port=31057;
const base="http://127.0.0.1:"+port;
const proc=spawn(process.execPath,["node_modules/next/dist/bin/next","start","-p",String(port)],{
 cwd:path.resolve(__dirname,"../contributor-pilot"),
 env:{...process.env,CTG_CONTRIBUTOR_PUBLIC_INTAKE_ONLY:"1",CTG_CONTRIBUTOR_PILOT_ENABLED:"0",VERCEL_ENV:"preview"},
 stdio:["ignore","pipe","pipe"]
});
let stderr="";
proc.stderr.on("data",buf=>{stderr+=String(buf).slice(0,4000)});
async function run(){
 try{
   let active=false;
   for(let i=0;i<60;i++){
     try{const r=await fetch(base+"/");if(r.ok){active=true;break;}}catch{}
     if(proc.exitCode!==null)break;
     await new Promise(resolve=>setTimeout(resolve,250));
   }
   if(!active)throw Error("Pilot app unavailable: "+stderr.slice(-1200));
   for(const route of ["/admin","/admin/example","/api/editor","/api/editor/example"]){
     const res=await fetch(base+route,{redirect:"manual"});
     assert.equal(res.status,404,route+" returned "+res.status);
   }
   const home=await fetch(base+"/");
   const html=await home.text();
   assert.ok(html.includes("Cheer for your team."),"mission text must be visible");
   assert.ok(!html.includes('href="/admin"'),"editor navigation must be hidden");
   const res=await fetch(base+"/api/submit",{
     method:"POST",headers:{"Origin":base},body:new FormData()
   });
   assert.ok([403,503].includes(res.status),"unconfigured public intake must fail closed");
   console.log("PASS: public-only mode blocks editorial endpoints, hides links, and rejects unconfigured intake");
 }finally{proc.kill("SIGTERM");}
}
run().catch(e=>{console.error(e);process.exitCode=1});
