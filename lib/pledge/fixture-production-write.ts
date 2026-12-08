import "server-only";
import type { NextRequest } from "next/server";

export function productionPledgeWritesEnabled(): boolean { return false; }
export function trustedProductionClientId(_request: NextRequest): string | null { return null; }
export async function handleProductionPledgeRequest(_request: NextRequest): Promise<Response> {
  return Response.json({ error: "Pledge recording is not available" }, {
    status: 503,
    headers: { "Cache-Control": "private, no-store" },
  });
}
