import { NextRequest, NextResponse } from "next/server";
import { productionPledgeWritesEnabled, handleProductionPledgeRequest } from "@/lib/pledge/production-write";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Anonymous withdrawal never accepts names/emails or a client-supplied receipt.
// It requires an existing HttpOnly cookie and the same production security gates.
export async function POST(request: NextRequest) {
  if (productionPledgeWritesEnabled()) return handleProductionPledgeRequest(request);
  return NextResponse.json({ error: "Pledge withdrawal is not yet available." }, {
    status: 503,
    headers: { "Cache-Control": "private, no-store" },
  });
}
