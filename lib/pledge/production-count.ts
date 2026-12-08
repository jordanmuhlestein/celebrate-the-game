import "server-only";
import { createClient } from "@supabase/supabase-js";
import { productionPledgeConfigured, PRODUCTION_PLEDGE_ORIGINS } from "./production-policy.mjs";

/**
 * Independent, off-by-default public aggregate read gate.
 * This does not enable production pledge writes.
 */
export function productionPledgeCountEnabled(): boolean {
  return process.env.CTG_PLEDGE_PROD_COUNT_ENABLED === "1"
    && productionPledgeConfigured({
      ...process.env,
      CTG_PLEDGE_PROD_ENABLED: "1",
    });
}

export function productionPledgeCountHostAllowed(protocol: string, host: string | null): boolean {
  const expected = process.env.CTG_PLEDGE_PROD_CANONICAL_ORIGIN;
  return productionPledgeCountEnabled()
    && protocol === "https:"
    && Boolean(expected && PRODUCTION_PLEDGE_ORIGINS.includes(expected))
    && host === new URL(expected!).host;
}

export function productionPledgeCountDb() {
  if (!productionPledgeCountEnabled()) throw new Error("Production pledge count disabled");
  return createClient(
    process.env.CTG_PLEDGE_PROD_SUPABASE_URL!,
    process.env.CTG_PLEDGE_PROD_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
