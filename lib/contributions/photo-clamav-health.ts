import "server-only";

import { createConnection } from "node:net";

/**
 * ClamAV operational readiness, deliberately separate from content moderation.
 * Uses only a local clamd Unix socket. We do not claim a process is healthy
 * solely because a scanner module is imported or a feature flag is set.
 *
 * VERSION includes the loaded signature DB's version and publication date.
 * Refuse stale, absent, ambiguous or future dates; don't trust an open socket.
 */
const SOCKET_RE = /^\/[A-Za-z0-9_./-]{1,120}$/;
const MAX_REPLY = 1024;
export type ClamdReadinessReceipt = Readonly<{
  engine: string;
  databaseVersion: number;
  signaturesPublishedAt: string;
  checkedAt: string;
  maxSignatureAgeHours: number;
}>;

async function command(socketPath: string, cmd: "PING" | "VERSION", timeoutMs: number): Promise<string> {
  if(!SOCKET_RE.test(socketPath) || socketPath.includes("..") ||
      timeoutMs < 100 || timeoutMs > 15000 || !Number.isSafeInteger(timeoutMs)) {
    throw new Error("ClamAV health-check configuration is invalid.");
  }
  return new Promise<string>((resolve,reject)=>{
    const socket=createConnection({path:socketPath});
    let finished=false;
    let reply=Buffer.alloc(0);
    const timeout=setTimeout(()=>finish(new Error("ClamAV health check timed out.")),timeoutMs);
    function finish(value:string|Error){
      if(finished)return;
      finished=true;clearTimeout(timeout);socket.destroy();
      if(value instanceof Error)reject(value);
      else resolve(value);
    }
    socket.once("connect",()=>{
      socket.write(Buffer.from("z"+cmd+"\0","ascii"),err=>{
        if(err)finish(new Error("ClamAV health request failed."));
      });
    });
    socket.on("data",chunk=>{
      if(reply.length+chunk.length>MAX_REPLY){
        finish(new Error("ClamAV health reply too large."));return;
      }
      reply=Buffer.concat([reply,chunk]);
      const nul=reply.indexOf(0);
      if(nul<0)return;
      if(nul!==reply.length-1){
        finish(new Error("ClamAV health reply is malformed."));return;
      }
      const result=reply.toString("utf8",0,nul);
      if(!result || result.includes("\n") || result.includes("\r")){
        finish(new Error("ClamAV health reply is malformed."));return;
      }
      finish(result);
    });
    socket.once("error",()=>finish(new Error("ClamAV health socket unavailable.")));
    socket.once("end",()=>finish(new Error("ClamAV health reply was incomplete.")));
    socket.once("close",()=>finish(new Error("ClamAV health socket closed early.")));
  });
}

export async function requireFreshClamd(
  socketPath:string,
  options:{now?:Date;maxSignatureAgeHours?:number;timeoutMs?:number}={},
):Promise<ClamdReadinessReceipt>{
  const now=options.now??new Date();
  const maxAge=options.maxSignatureAgeHours??96;
  const timeout=options.timeoutMs??2500;
  if(!Number.isFinite(now.getTime()) || !Number.isSafeInteger(maxAge) ||
    maxAge<1 || maxAge>168) {
    throw new Error("ClamAV signature freshness policy is invalid.");
  }
  const pong=await command(socketPath,"PING",timeout);
  if(pong!=="PONG")throw new Error("ClamAV daemon did not respond to PING.");
  const version=await command(socketPath,"VERSION",timeout);
  const match=/^ClamAV ([0-9]+(?:\.[0-9]+){2}(?:[-+][A-Za-z0-9.-]+)?)\/([0-9]{3,9})\/(.+)$/.exec(version);
  if(!match)throw new Error("ClamAV database version is unavailable.");
  const signatureDate=new Date(match[3]);
  const ageMs=now.getTime()-signatureDate.getTime();
  if(!Number.isFinite(signatureDate.getTime()) ||
      ageMs < -60*60*1000 || ageMs > maxAge*60*60*1000) {
    throw new Error("ClamAV loaded signature database is stale or unverifiable.");
  }
  const versionNumber=Number(match[2]);
  if(!Number.isSafeInteger(versionNumber)||versionNumber<=0)
    throw new Error("ClamAV database version is invalid.");
  return Object.freeze({
    engine:match[1],
    databaseVersion:versionNumber,
    signaturesPublishedAt:signatureDate.toISOString(),
    checkedAt:now.toISOString(),
    maxSignatureAgeHours:maxAge,
  });
}
