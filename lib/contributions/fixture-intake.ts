/* eslint-disable @typescript-eslint/no-unused-vars */
// Used only in read-only fixture builds by the Next.js module alias.
// None of the production database client, credential variables, or write
// operations can be imported into the fixture build output.
import type { NextRequest } from "next/server";

export class IntakeError extends Error {
  constructor(public statusCode: number, message: string) { super(message); }
}
const disabled = (): never => { throw new IntakeError(503, "Contributions are unavailable in this read-only preview."); };
export const noStore = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" };
export function failure(): Response {
  return Response.json({ error: "Contributions are unavailable in this read-only preview." },
    { status: 503, headers: noStore });
}
export function requireIntakeConfiguration() { return disabled(); }
export function requireSameOrigin(_req: NextRequest, _config: never) { return disabled(); }
export function verifyPilotInvitation(_code: unknown, _hash: string) { return disabled(); }
export function visitorDigest(_req: NextRequest, _secret: string) { return disabled(); }
export async function readSmallJson(_req: NextRequest): Promise<Record<string, unknown>> { return disabled(); }
export function validateTextContribution(_fields: Record<string, unknown>) { return disabled(); }
export function contributionDb(_config: never) { return disabled(); }
export function newStatusToken() { return disabled(); }
export function statusHash(_token: string) { return disabled(); }
