import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { NextRequest } from "next/server";
import {
  productionPledgeConfigured,
  productionPledgeOriginAllowed,
} from "./production-policy.mjs";

/**
 * Production-only adapter, intentionally NOT wired into /api/pledge routes.
 * Deployment, configuring environment variables, and merging this draft
 * cannot enable production recording until separately reviewed route changes.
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
