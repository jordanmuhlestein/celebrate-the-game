import { NextRequest, NextResponse } from "next/server";
import { productionPledgeWritesEnabled, handleProductionPledgeRequest } from "@/lib/pledge/production-write";
import { developmentPledgeEnabled, devPledgeDb, hashReceipt, noStoreHeaders, rateHash, receiptFromRequest, RECEIPT_COOKIE, sameOrigin } from "@/lib/pledge/development";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!developmentPledgeEnabled()) return NextResponse.json({ error: "Pledge recording is not yet available." }, { status: 503, headers: noStoreHeaders });
  const { data, error } = await devPledgeDb().rpc("ctg_pledge_count_dev");
  if (error) return NextResponse.json({ error: "Count unavailable" }, { status: 503, headers: noStoreHeaders });
  return NextResponse.json({ count: Number(data), label: "Online pledges recorded — development" }, { headers: noStoreHeaders });
}

export async function POST(request: NextRequest) {
  if (productionPledgeWritesEnabled()) return handleProductionPledgeRequest(request);
  if (!developmentPledgeEnabled()) return NextResponse.json({ error: "Pledge recording is not yet available." }, { status: 503, headers: noStoreHeaders });
  if (!sameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403, headers: noStoreHeaders });
  if (Number(request.headers.get("content-length") || "0") > 1024) return NextResponse.json({ error: "Request too large" }, { status: 413, headers: noStoreHeaders });
  const { receipt, isNew } = receiptFromRequest(request);
  const { data, error } = await devPledgeDb().rpc("ctg_pledge_record_dev", {
    p_receipt_hash: hashReceipt(receipt),
    p_rate_hash: rateHash(request),
  });
  if (error) return NextResponse.json({ error: "Unable to record pledge" }, { status: 503, headers: noStoreHeaders });
  if (data?.status === "rate_limited") return NextResponse.json({ error: "Too many pledges from this connection. Please try again later." }, { status: 429, headers: noStoreHeaders });
  if (data?.status !== "recorded" && data?.status !== "already_recorded") return NextResponse.json({ error: "Unexpected recording result" }, { status: 503, headers: noStoreHeaders });
  const response = NextResponse.json({ status: data.status, count: Number(data.count) }, { headers: noStoreHeaders });
  if (isNew) response.cookies.set(RECEIPT_COOKIE, receipt, {
    httpOnly: true, sameSite: "lax", secure: request.nextUrl.protocol === "https:", path: "/",
    maxAge: 60 * 60 * 24 * 180,
  });
  return response;
}
