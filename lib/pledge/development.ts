import "server-only";
import { createHmac, randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import type { NextRequest } from "next/server";

const DEVELOPMENT_REF = "wkgyajmdxygnbfwxdgrz";
export const RECEIPT_COOKIE = "ctg_pledge_receipt_dev";
const HEX = /^[a-f0-9]{64}$/;

export function developmentPledgeEnabled(): boolean {
  return process.env.CTG_PLEDGE_DEV_WRITES_ENABLED === "1"
    && process.env.VERCEL_ENV !== "production"
    && process.env.CTG_PREVIEW_FIXTURES !== "1"
    && process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE !== "1"
    && process.env.CTG_PLEDGE_DEV_SUPABASE_URL === `https://${DEVELOPMENT_REF}.supabase.co`
    && Boolean(process.env.CTG_PLEDGE_DEV_SERVICE_ROLE_KEY)
    && (process.env.CTG_PLEDGE_DEV_HASH_SECRET?.length ?? 0) >= 32;
}
export function devPledgeDb() {
  if (!developmentPledgeEnabled()) throw new Error("Development pledge storage disabled");
  return createClient(
    process.env.CTG_PLEDGE_DEV_SUPABASE_URL!,
    process.env.CTG_PLEDGE_DEV_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
export function hashReceipt(receipt: string): string {
  return createHmac("sha256", process.env.CTG_PLEDGE_DEV_HASH_SECRET!).update("receipt:" + receipt).digest("hex");
}
export function receiptFromRequest(req: NextRequest): { receipt: string; isNew: boolean } {
  const existing = req.cookies.get(RECEIPT_COOKIE)?.value;
  if (existing && HEX.test(existing)) return { receipt: existing, isNew: false };
  return { receipt: randomBytes(32).toString("hex"), isNew: true };
}
export function rateHash(req: NextRequest): string {
  // Vercel forwards the originating client address; never store the raw address.
  // This is proportionate abuse friction, not proof of one unique person per pledge.
  const source = req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()
    || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || "unknown";
  const bucket = Math.floor(Date.now() / 3600000);
  return createHmac("sha256", process.env.CTG_PLEDGE_DEV_HASH_SECRET!)
    .update(`hour:${bucket}:ip:${source}`).digest("hex");
}
export function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host) return false;
  // Next.js may normalize req.nextUrl.hostname to localhost in local development,
  // even when the actual HTTP Host is 127.0.0.1. Compare the browser's Origin
  // against the exact host receiving the request while retaining the URL scheme.
  // Before enabling production writes, review the canonical-domain/proxy trust boundary.
  return origin === `${req.nextUrl.protocol}//${host}`;
}
export const noStoreHeaders = { "Cache-Control": "no-store" };
