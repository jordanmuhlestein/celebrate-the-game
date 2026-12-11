/* eslint-disable @typescript-eslint/no-require-imports -- Node regression harness for the private worker only. */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const net = require("node:net");
const os = require("node:os");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");
const sharp = require("sharp");

function loadMalwareScanner() {
  const sourcePath = path.join(__dirname, "../lib/contributions/photo-clamav-scanner.ts");
  const source = fs.readFileSync(sourcePath, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const moduleObject = { exports: {} };
  const localRequire = (id) => {
    if (id === "server-only") return {};
    if (id === "./photo-safety") return { CTG_PHOTO_MAX_BYTES: 10 * 1024 * 1024 };
    return require(id);
  };
  vm.runInThisContext("(function(require,module,exports){" + output + "\n})",
    { filename: sourcePath })(localRequire, moduleObject, moduleObject.exports);
  return moduleObject.exports;
}

const { createIsolatedClamdScanner } = loadMalwareScanner();
const benignPhoto = () =>
  sharp({ create: { width: 24, height: 19, channels: 3, background: "#184a50" } })
    .png().toBuffer();

async function fakeDaemon(verdict, options = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ctg-malware-fixture-"));
  const socketPath = path.join(dir, "clamd.sock");
  const records = [];
  const liveSockets = new Set();
  let parsedOriginal = null;
  let completed = false;
  const server = net.createServer(socket => {
    liveSockets.add(socket);
    socket.once("close", () => liveSockets.delete(socket));
    if (options.closeImmediately) {
      socket.destroy();
      return;
    }
    socket.on("data", chunk => {
      records.push(chunk);
      const all = Buffer.concat(records);
      const command = Buffer.from("zINSTREAM\0");
      if (all.length < command.length || !all.subarray(0, command.length).equals(command)) return;
      let offset = command.length;
      const parts = [];
      while (all.length >= offset + 4) {
        const length = all.readUInt32BE(offset);
        if (length === 0) {
          if (!completed) {
            completed = true;
            parsedOriginal = Buffer.concat(parts);
            if (!options.neverRespond) socket.end(verdict);
          }
          return;
        }
        if (all.length < offset + 4 + length) return;
        parts.push(all.subarray(offset + 4, offset + 4 + length));
        offset += 4 + length;
      }
    });
  });
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(socketPath, resolve);
  });
  return {
    socketPath,
    received: () => parsedOriginal,
    completed: () => completed,
    async close() {
      for (const s of liveSockets) s.destroy();
      await new Promise(resolve => server.close(resolve));
      fs.rmSync(dir, { recursive: true, force: true });
    },
  };
}

test("clamd scanner streams exact original PNG bytes and accepts only clean verdict", async () => {
  const original = await benignPhoto();
  const daemon = await fakeDaemon(Buffer.from("stream: OK\0"));
  try {
    const scanner = createIsolatedClamdScanner(daemon.socketPath, 3000);
    assert.equal(await scanner(original), "clean");
    assert.equal(daemon.completed(), true);
    assert.deepEqual(daemon.received(), original);
  } finally { await daemon.close(); }
});

test("clamd signature detection returns blocked, not clean", async () => {
  const daemon = await fakeDaemon(Buffer.from("stream: TEST-MOCK-SIGNATURE FOUND\0"));
  try {
    assert.equal(await createIsolatedClamdScanner(daemon.socketPath)(await benignPhoto()), "blocked");
  } finally { await daemon.close(); }
});

test("clamd rejects scan errors and does not interpret them as clean", async () => {
  const daemon = await fakeDaemon(Buffer.from("stream: scan failure ERROR\0"));
  try {
    await assert.rejects(createIsolatedClamdScanner(daemon.socketPath)(await benignPhoto()),
      /acceptable verdict/);
  } finally { await daemon.close(); }
});

test("clamd rejects malformed, truncated or ambiguous replies", async () => {
  for (const reply of ["stream: OK\n", "stream: OK\0stream: ERROR\0", "stream: Okay\0"]) {
    const daemon = await fakeDaemon(Buffer.from(reply));
    try {
      await assert.rejects(createIsolatedClamdScanner(daemon.socketPath)(await benignPhoto()));
    } finally { await daemon.close(); }
  }
});

test("clamd unavailable local socket fails closed", async () => {
  const scanner = createIsolatedClamdScanner("/tmp/ctg-nonexistent-clamd-2026.sock", 500);
  await assert.rejects(scanner(await benignPhoto()), /connection failed/);
});

test("clamd disconnect and timeout both fail closed", async () => {
  const original = await benignPhoto();
  const abrupt = await fakeDaemon(Buffer.from(""), { closeImmediately: true });
  try {
    await assert.rejects(createIsolatedClamdScanner(abrupt.socketPath, 500)(original));
  } finally { await abrupt.close(); }
  const hung = await fakeDaemon(Buffer.from(""), { neverRespond: true });
  try {
    await assert.rejects(createIsolatedClamdScanner(hung.socketPath, 200)(original),
      /timed out/);
  } finally { await hung.close(); }
});

test("clamd scanner refuses arbitrary TCP endpoints, invalid socket paths, and oversized input", async () => {
  assert.throws(() => createIsolatedClamdScanner("127.0.0.1:3310"), /configuration/);
  assert.throws(() => createIsolatedClamdScanner("/run/clamav/evil\nctl"), /configuration/);
  assert.throws(() => createIsolatedClamdScanner("/run/clamav/clamd.ctl", 60_000), /configuration/);
  const scanner = createIsolatedClamdScanner("/tmp/ctg-nonexistent-clamd-2026.sock");
  await assert.rejects(scanner(Buffer.alloc(10 * 1024 * 1024 + 1)), /oversized/);
  await assert.rejects(scanner(Buffer.alloc(0)), /oversized/);
});


function loadClamdHealth(){
  const sourcePath=path.join(__dirname,"../lib/contributions/photo-clamav-health.ts");
  const compiled=ts.transpileModule(fs.readFileSync(sourcePath,"utf8"),{
    compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},
  }).outputText;
  const m={exports:{}};
  vm.runInThisContext("(function(require,module,exports){"+compiled+"\n})",
    {filename:sourcePath})((id)=>id==="server-only"?{}:require(id),m,m.exports);
  return m.exports.requireFreshClamd;
}
async function healthDaemon(respond){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),"ctg-clamd-health-"));
  const socketPath=path.join(dir,"daemon.sock");
  const live=new Set();
  const server=net.createServer(socket=>{
    live.add(socket);
    socket.on("close",()=>live.delete(socket));
    socket.once("data",chunk=>{
      const request=chunk.toString("ascii");
      if(!request.startsWith("z")||!request.endsWith("\0"))socket.destroy();
      else {
        const reply=respond(request.slice(1,-1));
        if(reply!==null)socket.end(Buffer.from(reply+"\0"));
      }
    });
  });
  await new Promise((ok,bad)=>{server.once("error",bad);server.listen(socketPath,ok);});
  return {socketPath,async close(){
    for(const socket of live)socket.destroy();
    await new Promise(resolve=>server.close(resolve));
    fs.rmSync(dir,{recursive:true,force:true});
  }};
}
test("clamd health check verifies PING and fresh signature DB version independently of file screening",async()=>{
  const check=loadClamdHealth();
  const fakeNow=new Date("2026-12-08T18:00:00.000Z");
  const server=await healthDaemon(command=>command==="PING"?"PONG":
    command==="VERSION"?"ClamAV 1.4.3/27901/Tue Dec 08 10:00:00 2026":null);
  try{
    const result=await check(server.socketPath,{now:fakeNow,maxSignatureAgeHours:96});
    assert.equal(result.engine,"1.4.3");
    assert.equal(result.databaseVersion,27901);
    assert.ok(result.signaturesPublishedAt.startsWith("2026-12-08"));
    assert.equal(result.maxSignatureAgeHours,96);
  }finally{await server.close();}
});
test("health gate rejects stale, unverifiable, and missing scanner versions",async()=>{
  const check=loadClamdHealth();
  const fakeNow=new Date("2026-12-08T18:00:00.000Z");
  for(const version of [
    "ClamAV 1.4.3/27400/Tue Dec 01 10:00:00 2026",
    "ClamAV 1.4.3/0/invalid",
    "COMMAND UNAVAILABLE",
    "ClamAV 1.4.3/27901/Mon Dec 28 10:00:00 2026"
  ]){
    const server=await healthDaemon(command=>command==="PING"?"PONG":version);
    try{
      await assert.rejects(check(server.socketPath,{now:fakeNow}),/unavailable|stale|invalid/);
    }finally{await server.close();}
  }
});
test("health gate fails closed on wrong PONG, dead socket, and invalid paths",async()=>{
  const check=loadClamdHealth();
  const fakeNow=new Date("2026-12-08T18:00:00.000Z");
  const server=await healthDaemon(command=>command==="PING"?"ALMOST":null);
  try{
    await assert.rejects(check(server.socketPath,{now:fakeNow}),/PING/);
  }finally{await server.close();}
  await assert.rejects(check("/tmp/ctg-nonexistent-clamd-2026.sock",{now:fakeNow}),/socket/);
  await assert.rejects(check("127.0.0.1:3310",{now:fakeNow}),/configuration/);
});
