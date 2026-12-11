import { createConnection } from "node:net";
import { deflateSync } from "node:zlib";

// Standalone smoke check. Runs ONLY within the explicit private Docker test.
// Never receives real CTG images or keys; creates generated samples in memory.
const SOCKET = process.env.CTG_CLAMD_SOCKET || "/clamav/clamd.sock";
const STARTUP_DEADLINE_MS = 180_000;
const SCAN_TIMEOUT_MS = 15_000;
const MAX_REPLY_BYTES = 1024;

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let i = 0; i < 8; i++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type, bytes) {
  const typeBytes = Buffer.from(type, "ascii");
  const length = Buffer.alloc(4);
  length.writeUInt32BE(bytes.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(Buffer.concat([typeBytes, bytes])));
  return Buffer.concat([length, typeBytes, bytes, checksum]);
}

function harmlessOnePixelPng() {
  const header = Buffer.from([0, 0, 0, 1, 0, 0, 0, 1, 8, 2, 0, 0, 0]);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", header),
    pngChunk("IDAT", deflateSync(Buffer.from([0, 34, 68, 85]))),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
}

function harmlessAntivirusTestSignature() {
  // Standard EICAR industry test string: NOT malware. Never a CTG upload.
  // Deliberately constructed in memory, never stored as a file.
  return Buffer.from([
    "X5O!P%@AP[4\\PZX54(P^)7CC)7}",
    "$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*",
  ].join(""), "ascii");
}

function scanViaSocket(bytes) {
  return new Promise((resolve, reject) => {
    const socket = createConnection({ path: SOCKET });
    let settled = false;
    let answer = Buffer.alloc(0);
    const timer = setTimeout(() => finish(new Error("scan timeout")), SCAN_TIMEOUT_MS);
    function finish(problem, response) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      socket.destroy();
      if (problem) reject(problem);
      else resolve(response);
    }
    socket.on("error", () => finish(new Error("scanner unavailable")));
    socket.on("end", () => finish(new Error("truncated scanner reply")));
    socket.on("close", () => finish(new Error("scanner closed early")));
    socket.on("data", chunk => {
      if (settled) return;
      if (answer.length + chunk.length > MAX_REPLY_BYTES) {
        return finish(new Error("oversized scanner reply"));
      }
      answer = Buffer.concat([answer, chunk]);
      const terminator = answer.indexOf(0);
      if (terminator === -1) return;
      if (terminator !== answer.length - 1) {
        return finish(new Error("ambiguous scanner reply"));
      }
      finish(null, answer.toString("utf8", 0, terminator));
    });
    socket.once("connect", () => {
      const length = Buffer.alloc(4);
      length.writeUInt32BE(bytes.length);
      socket.write(Buffer.from("zINSTREAM\0", "ascii"));
      socket.write(length);
      socket.write(bytes);
      socket.write(Buffer.alloc(4));
    });
  });
}

export async function runScannerSmokeCheck() {
  const png = harmlessOnePixelPng();
  const signature = harmlessAntivirusTestSignature();
  if (signature.byteLength !== 68 ||
      !png.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
    throw new Error("Generated fixtures are invalid.");
  }

  const deadline = Date.now() + STARTUP_DEADLINE_MS;
  let clean;
  do {
    try {
      clean = await scanViaSocket(png);
      break;
    } catch {
      if (Date.now() + 2500 >= deadline) {
        throw new Error("ClamAV daemon never became ready.");
      }
      await new Promise(resolve => setTimeout(resolve, 2500));
    }
  } while (true);
  if (clean !== "stream: OK") throw new Error("Scanner rejected generated benign PNG.");

  const blocked = await scanViaSocket(signature);
  if (!/^stream: [\x20-\x7e]{1,200} FOUND$/.test(blocked)) {
    throw new Error("Scanner did not detect harmless EICAR test signature.");
  }

  console.log("PASS: scanner accepted generated benign PNG.");
  console.log("PASS: scanner recognized harmless EICAR antivirus test signature.");
  console.log("No real photos, credentials, or external moderation endpoints were used.");
}

if (process.argv[1]?.endsWith("probe-clamav-socket.mjs")) {
  runScannerSmokeCheck().catch(error => {
    console.error("ClamAV smoke check failed:", error.message);
    process.exitCode = 1;
  });
}
