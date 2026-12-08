import { NextRequest, NextResponse } from "next/server";
import { productionPledgeWritesEnabled, handleProductionPledgeRequest } from "@/lib/pledge/production-write";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Private browser-receipt status only. This is not a public signer lookup.
// No query-parameter receipts, no names/emails, and no preview DB access.
export async function GET(request: NextRequest) {
  if (productionPledgeWritesEnabled()) return handleProductionPledgeRequest(request);
  return NextResponse.json({ error: "Pledge status is not available" }, {
    status: 503,
    headers: { "Cache-Control": "private, no-store" },
  });
}
