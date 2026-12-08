import "server-only";
import { verifiedVercelClientIp } from "./proxy-boundary.mjs";
import type { NextRequest } from "next/server";
import { handleProductionPledgeHttp } from "./production-http.mjs";
import { productionPledgeConfigured } from "./production-policy.mjs";
import { productionPledgeDb } from "./production";

/**
 * The proxy-verification switch is a separate launch gate.
 * It must remain off until a deployed, no-write Vercel canary confirms
 * the trustworthy origin, client address and TLS header behavior.
 */
export function productionPledgeWritesEnabled(): boolean {
  return productionPledgeConfigured(process.env)
    && process.env.CTG_PLEDGE_PROD_COUNT_ENABLED === "1"
    && process.env.CTG_PLEDGE_PROD_PROXY_VERIFIED === "1";
}

/**
 * Vercel sets this header at its network boundary. Do not trust arbitrary
 * forwarded chains, client JSON, x-real-ip or x-forwarded-for fallbacks.
 * Requests with missing/ambiguous values fail closed.
 */
export function trustedProductionClientId(request: NextRequest): string | null {
  if (!productionPledgeWritesEnabled()) return null;
  return verifiedVercelClientIp(request.headers);
}

export async function handleProductionPledgeRequest(request: NextRequest): Promise<Response> {
  if (!productionPledgeWritesEnabled()) {
    return Response.json({ error: "Pledge recording is not available" }, {
      status: 503, headers: { "Cache-Control": "private, no-store" },
    });
  }
  const trustedClientId = trustedProductionClientId(request);
  if (!trustedClientId) {
    return Response.json({ error: "Pledge recording is not available" }, {
      status: 503, headers: { "Cache-Control": "private, no-store" },
    });
  }
  const client = productionPledgeDb();
  return handleProductionPledgeHttp(request, {
    env: process.env,
    db: {
      rpc: async (name: string, args?: Record<string, unknown>) => {
        // Supabase RPC builders are PromiseLike, not native Promises.
        const { data, error } = await client.rpc(name, args ?? {});
        return { data, error };
      },
    },
    trustedClientId,
  });
}
