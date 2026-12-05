import "server-only";

import { createConnection } from "node:net";
import { CTG_PHOTO_MAX_BYTES } from "./photo-safety";

/**
 * Local-only ClamAV clamd adapter for an ISOLATED trusted photo worker.
 *
 * Uses a Unix domain socket with the documented zINSTREAM protocol; never
 * opens a TCP listener or sends original photo data to a remote endpoint.
 *
 * Constructing the adapter does NOT start clamd and does NOT mean operational
 * malware protection exists. The real worker must have fresh signatures,
 * isolated execution, restricted filesystem/socket access, and health checks.
 *
 * A FOUND verdict blocks the photo; any error, timeout, incomplete response,
 * incorrect response, or unavailable scanner rejects (fails closed).
 */
const COMMAND = Buffer.from("zINSTREAM\0", "ascii");
const TERMINATOR = Buffer.alloc(4);
const CHUNK_SIZE = 64 * 1024;
const MAX_REPLY_BYTES = 1024;
const DEFAULT_TIMEOUT_MS = 15_000;

export type ClamdScanResult = "clean" | "blocked";

export function createIsolatedClamdScanner(
  socketPath: string,
  timeoutMs = DEFAULT_TIMEOUT_MS,
): (original: Buffer) => Promise<ClamdScanResult> {
  if (typeof socketPath !== "string" ||
      !socketPath.startsWith("/") ||
      socketPath.length > 100 ||
      /[\x00-\x1f\x7f]/.test(socketPath) ||
      !Number.isSafeInteger(timeoutMs) ||
      timeoutMs < 100 || timeoutMs > 30_000) {
    throw new Error("Isolated malware scanner configuration is invalid.");
  }

  return async function checkMalware(original: Buffer): Promise<ClamdScanResult> {
    if (!Buffer.isBuffer(original) || original.length < 1 ||
        original.length > CTG_PHOTO_MAX_BYTES) {
      throw new Error("Malformed or oversized malware scan input.");
    }

    return new Promise<ClamdScanResult>((resolve, reject) => {
      const socket = createConnection({ path: socketPath });
      let settled = false;
      let reply = Buffer.alloc(0);
      const timer = setTimeout(() => {
        finish(new Error("Malware scan timed out."));
      }, timeoutMs);

      function finish(value: Error | ClamdScanResult) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        socket.destroy();
        if (value instanceof Error) reject(value);
        else resolve(value);
      }

      function write(packet: Buffer) {
        return new Promise<void>((success, failure) => {
          if (settled) return failure(new Error("Malware scanner connection ended."));
          socket.write(packet, error => {
            if (error) failure(new Error("Malware scanner write failed."));
            else success();
          });
        });
      }

      socket.on("error", () => finish(new Error("Malware scanner connection failed.")));
      socket.on("end", () => finish(new Error("Malware scanner reply was incomplete.")));
      socket.on("close", () => finish(new Error("Malware scanner closed before a verdict.")));

      socket.on("data", chunk => {
        if (settled) return;
        if (reply.length + chunk.length > MAX_REPLY_BYTES) {
          finish(new Error("Malware scanner returned an oversized reply."));
          return;
        }
        reply = Buffer.concat([reply, chunk]);
        const terminator = reply.indexOf(0);
        if (terminator === -1) return;
        if (terminator !== reply.length - 1) {
          finish(new Error("Malware scanner returned an invalid reply."));
          return;
        }
        const response = reply.toString("utf8", 0, terminator);
        if (response === "stream: OK") {
          finish("clean");
        } else if (/^stream: [\x20-\x7e]{1,200} FOUND$/.test(response)) {
          finish("blocked");
        } else {
          finish(new Error("Malware scanner did not return an acceptable verdict."));
        }
      });

      socket.once("connect", () => {
        // Do not log, save to a temporary filesystem path, or echo originals.
        void (async () => {
          await write(COMMAND);
          for (let start = 0; start < original.length; start += CHUNK_SIZE) {
            const data = original.subarray(start, Math.min(start + CHUNK_SIZE, original.length));
            const length = Buffer.alloc(4);
            length.writeUInt32BE(data.length, 0);
            await write(length);
            await write(data);
          }
          await write(TERMINATOR);
        })().catch(() => finish(new Error("Malware scan stream could not be completed.")));
      });
    });
  };
}
