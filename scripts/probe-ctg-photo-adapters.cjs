/* eslint-disable @typescript-eslint/no-require-imports -- isolated CI adapter probe */
"use strict";
// Runs only inside the separate no-network ClamAV probe container. No user
// images, service-role keys, external uploads or moderation providers.
const fs=require("node:fs");
const vm=require("node:vm");
const {deflateSync}=require("node:zlib");
const SOCKET=process.env.CTG_CLAMD_SOCKET||"/clamav/clamd.sock";
function loadRealAdapter(basename){
  const filename="/probe/compiled/"+basename+".cjs";
  const source=fs.readFileSync(filename,"utf8");
  const m={exports:{}};
  const localRequire=id=>id==="server-only"?{}:
    id==="./photo-safety"?{CTG_PHOTO_MAX_BYTES:10*1024*1024}:require(id);
  vm.runInThisContext("(function(require,module,exports){"+source+"\n})",
    {filename})(localRequire,m,m.exports);
  return m.exports;
}
function crc32(bytes){
  let crc=0xffffffff;
  for(const byte of bytes){
    crc^=byte;
    for(let i=0;i<8;i++)crc=(crc>>>1) ^ ((crc&1)?0xedb88320:0);
  }
  return (crc^0xffffffff)>>>0;
}
function chunk(kind,bytes){
  const type=Buffer.from(kind,"ascii"),size=Buffer.alloc(4),crc=Buffer.alloc(4);
  size.writeUInt32BE(bytes.length);
  crc.writeUInt32BE(crc32(Buffer.concat([type,bytes])));
  return Buffer.concat([size,type,bytes,crc]);
}
function safeOnePixelPng(){
  const ihdr=Buffer.from([0,0,0,1,0,0,0,1,8,2,0,0,0]);
  return Buffer.concat([
    Buffer.from([137,80,78,71,13,10,26,10]),
    chunk("IHDR",ihdr),
    chunk("IDAT",deflateSync(Buffer.from([0,56,109,84]))),
    chunk("IEND",Buffer.alloc(0)),
  ]);
}
function benignEicarAntivirusSignature(){
  // Standard harmless industry test signature; NOT a malware specimen.
  return Buffer.from([
    "X5O!P%@AP[4\\PZX54(P^)7CC)7}",
    "$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*",
  ].join(""),"ascii");
}
async function main(){
  const readiness=loadRealAdapter("photo-clamav-health");
  const scanner=loadRealAdapter("photo-clamav-scanner");
  // Real client code against the real clamd socket, not the mocked test socket.
  const receipt=await readiness.requireFreshClamd(SOCKET,{
    timeoutMs:5000,maxSignatureAgeHours:96,
  });
  if(!receipt.databaseVersion||receipt.maxSignatureAgeHours!==96){
    throw new Error("A complete fresh signature receipt was not obtained.");
  }
  const inspect=scanner.createIsolatedClamdScanner(SOCKET,15000);
  if(await inspect(safeOnePixelPng())!=="clean"){
    throw new Error("Actual CTG scanner refused a harmless generated PNG.");
  }
  if(await inspect(benignEicarAntivirusSignature())!=="blocked"){
    throw new Error("Actual CTG scanner did not detect the harmless EICAR test signature.");
  }
  console.log("PASS: CTG production ClamAV health adapter verified actual daemon and fresh definitions.");
  console.log("PASS: CTG production ClamAV scan adapter accepted a generated harmless PNG.");
  console.log("PASS: CTG production ClamAV scan adapter blocked the harmless EICAR test signature.");
  console.log("ClamAV engine:",receipt.engine,
    "database version:",receipt.databaseVersion);
  console.log("No CTG user content, private images, Supabase credentials, or network access used.");
}
main().catch(error=>{
  // Never log image bytes; the failure is just a static error message.
  console.error("CTG actual-engine adapter probe failed:",error.message);
  process.exitCode=1;
});
