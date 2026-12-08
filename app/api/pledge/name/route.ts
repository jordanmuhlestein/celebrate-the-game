import { NextRequest, NextResponse } from "next/server";
import {
  developmentPledgeEnabled,
  devPledgeDb,
  hashReceipt,
  noStoreHeaders,
  RECEIPT_COOKIE,
  sameOrigin,
} from "@/lib/pledge/development";
import { normalizePledgeDisplayName } from "@/lib/pledge/name-policy.mjs";

export const runtime = "nodejs";

/**
 * Development only. Name never returned, publicly listed or logged.
 * Absent/blank names remain wholly voluntary; blank clears a saved name.
 */
export async function POST(request: NextRequest) {
  if (!developmentPledgeEnabled()) {
    return NextResponse.json({ error: "Name sharing is not yet available" }, { status: 503, headers: noStoreHeaders });
  }
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: "Origin not allowed" }, { status: 403, headers: noStoreHeaders });
  }
  if (Number(request.headers.get("content-length") || "0") > 1024) {
    return NextResponse.json({ error: "Request too large" }, { status: 413, headers: noStoreHeaders });
  }
  const raw = await request.text();
  if (raw.length > 1024) return NextResponse.json({ error: "Request too large" }, { status: 413, headers: noStoreHeaders });
  let parsed: unknown;
  try { parsed = JSON.parse(raw); }
  catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400, headers: noStoreHeaders }); }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) ||
      Object.keys(parsed).length !== 1 || !Object.hasOwn(parsed, "displayName")) {
    return NextResponse.json({ error: "Invalid name" }, { status: 400, headers: noStoreHeaders });
  }
  const name = normalizePledgeDisplayName((parsed as { displayName: unknown }).displayName);
  if (name === null) return NextResponse.json({ error: "Invalid name" }, { status: 400, headers: noStoreHeaders });
  const receipt = request.cookies.get(RECEIPT_COOKIE)?.value;
  if (!receipt || !/^[a-f0-9]{64}$/.test(receipt)) {
    return NextResponse.json({ error: "Pledge receipt missing" }, { status: 401, headers: noStoreHeaders });
  }
  const { data, error } = await devPledgeDb().rpc("ctg_pledge_set_name_dev", {
    p_receipt_hash: hashReceipt(receipt),
    p_display_name: name,
  });
  if (error || data?.saved !== true) {
    return NextResponse.json({ error: "Could not save name" }, { status: 503, headers: noStoreHeaders });
  }
  return NextResponse.json({ saved: true, hasName: data.has_name === true }, { headers: noStoreHeaders });
}
