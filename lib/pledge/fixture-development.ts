import "server-only";
import type { NextRequest } from "next/server";

// Deliberately unavailable in every fixture build. No database client,
// credentials, network access, receipt generation, or persisted actions.
export const RECEIPT_COOKIE = "ctg_pledge_receipt_dev";
export const noStoreHeaders = { "Cache-Control": "no-store" };
export function developmentPledgeEnabled(): boolean { return false; }
export function devPledgeDb(): never { throw new Error("Pledge writes are blocked in fixture builds"); }
export function hashReceipt(_receipt: string): never { throw new Error("Pledge hashes are blocked in fixture builds"); }
export function receiptFromRequest(_req: NextRequest): never { throw new Error("Pledge receipts are blocked in fixture builds"); }
export function rateHash(_req: NextRequest): never { throw new Error("Pledge rate tracking is blocked in fixture builds"); }
export function sameOrigin(_req: NextRequest): boolean { return false; }
