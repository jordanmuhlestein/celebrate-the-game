import { NextRequest, NextResponse } from "next/server";
import { productionPledgeCountDb, productionPledgeCountHostAllowed } from "@/lib/pledge/production-count";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };

/** Public aggregate only. Never returns receipt hashes or favorite schools. */
export async function GET(request: NextRequest) {
  if (!productionPledgeCountHostAllowed(request.nextUrl.protocol, request.headers.get("host"))) {
    return NextResponse.json({ error: "Pledge count unavailable" }, { status: 503, headers });
  }
  try {
    const { data, error } = await productionPledgeCountDb().rpc("ctg_pledge_count_prod");
    if (error || typeof data !== "number" || !Number.isSafeInteger(data) || data < 0) {
      return NextResponse.json({ error: "Pledge count unavailable" }, { status: 503, headers });
    }
    return NextResponse.json({ count: data }, { headers });
  } catch {
    return NextResponse.json({ error: "Pledge count unavailable" }, { status: 503, headers });
  }
}
