import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { NextRequest } from "next/server";
import {
  productionPledgeConfigured,
  productionPledgeOriginAllowed,
} from "./production-policy.mjs";

/**
 * Production-only server adapter used by the staged production-write gate.
 * Merging or deploying does not activate writes: production enable, count
 * enable, and verified proxy switches must all be explicitly configured.
 */
export function productionPledgeEnabled(): boolean {
  return productionPledgeConfigured(process.env);
}

export function productionPledgeDb() {
  if (!productionPledgeEnabled()) throw new Error("Production pledge storage disabled");
  return createClient(
    process.env.CTG_PLEDGE_PROD_SUPABASE_URL!,
    process.env.CTG_PLEDGE_PROD_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}

export function sameApprovedProductionOrigin(req: NextRequest): boolean {
  return productionPledgeOriginAllowed(process.env, {
    origin: req.headers.get("origin"),
    host: req.headers.get("host"),
    protocol: req.nextUrl.protocol,
  });
}
