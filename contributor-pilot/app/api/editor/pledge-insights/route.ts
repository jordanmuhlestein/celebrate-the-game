import { NextRequest } from "next/server";
import { requireFounder, PublicError, responseError, noStore } from "../../../../lib/server";
import { samplePledgeInsights } from "../../../../lib/pledge-insights-fixture.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Founder-authenticated, sample-only view.
 * The real private Pledge database has NOT been authorized for reporting.
 * It is deliberately impossible to return real pledge or signer data here.
 */
export async function GET(request: NextRequest) {
  try {
    // Authorize the founder, not merely the bearer token's existence.
    await requireFounder(request);

    // A second, explicit, Vercel Preview-only gate prevents sample stats
    // from ever being presented as the production founder report.
    if (process.env.VERCEL_ENV !== "preview" ||
        process.env.CTG_PLEDGE_INSIGHTS_PREVIEW_FIXTURE !== "1") {
      throw new PublicError(503, "Pledge Insights will be available after a reviewed launch.");
    }
    return Response.json(samplePledgeInsights(), { headers: noStore });
  } catch (error) {
    return responseError(error);
  }
}
