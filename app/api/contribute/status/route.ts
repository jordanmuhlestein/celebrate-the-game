import type { NextRequest } from "next/server";
import {
  contributionDb, failure, noStore, readSmallJson, requireIntakeConfiguration,
  requireSameOrigin, statusHash, IntakeError,
} from "@/lib/contributions/intake";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    // Contributors can check a private receipt even if new intake is paused.
    const config = requireIntakeConfiguration(process.env, { allowPaused: true });
    requireSameOrigin(req, config);
    const body = await readSmallJson(req);
    if (typeof body.token !== "string" || !/^[A-Za-z0-9_-]{40,60}$/.test(body.token)) {
      throw new IntakeError(400, "This private tracking link is invalid.");
    }
    const { data, error } = await contributionDb(config).rpc("ctg_pilot_get_status", {
      p_token_hash: statusHash(body.token),
    });
    if (error) throw new IntakeError(503, "We couldn't check the status right now.");
    if (!data) throw new IntakeError(404, "This private tracking link is invalid or has expired.");
    return Response.json({ status: data.status, received_at: data.received_at, updated_at: data.updated_at },
      { headers: noStore });
  } catch (error) { return failure(error); }
}
export async function GET() {
  return Response.json({ error: "Method not allowed." }, { status: 405, headers: noStore });
}
