import type { NextRequest } from "next/server";
import { notifyNewContribution } from "@/lib/contributions/editor-notifications";
import {
  contributionDb, failure, newStatusToken, noStore, readSmallJson,
  requireIntakeConfiguration, requireSameOrigin, validateTextContribution,
  visitorDigest, IntakeError,
} from "@/lib/contributions/intake";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const config = requireIntakeConfiguration();
    requireSameOrigin(req, config);
    const body = await readSmallJson(req);
    const payload = validateTextContribution(body);
    const { token, tokenHash } = newStatusToken();
    const { data, error } = await contributionDb(config).rpc("ctg_pilot_enqueue", {
      p_payload: payload,
      p_token_hash: tokenHash,
      p_visitor_digest: visitorDigest(req, config.rateSecret),
      p_expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    });
    if (error || !data?.id) {
      throw new IntakeError(503, "We couldn't record your contribution right now.");
    }
    // Best-effort alert after durable DB insert; a mail outage never fails the submission.
    await notifyNewContribution(data.id);
    // The status token is returned only to the contributor; it stays out of query strings.
    return Response.json({ received: true, statusUrl: "/contribute/status#token=" + encodeURIComponent(token) },
      { status: 201, headers: noStore });
  } catch (error) { return failure(error); }
}
export async function GET() {
  return Response.json({ error: "Method not allowed." }, { status: 405, headers: noStore });
}
