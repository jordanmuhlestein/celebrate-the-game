import { NextRequest, NextResponse } from "next/server";
import { productionPledgeWritesEnabled, handleProductionPledgeRequest } from "@/lib/pledge/production-write";
import { developmentPledgeEnabled, devPledgeDb, hashReceipt, noStoreHeaders, RECEIPT_COOKIE, sameOrigin } from "@/lib/pledge/development";
import { pledgeSchoolCatalog } from "@/lib/pledge/schoolCatalog";

export const runtime = "nodejs";
export async function POST(request: NextRequest) {
  if (productionPledgeWritesEnabled()) return handleProductionPledgeRequest(request);
  if (!developmentPledgeEnabled()) return NextResponse.json({ error: "Not available" }, { status: 503, headers: noStoreHeaders });
  if (!sameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403, headers: noStoreHeaders });
  const raw = await request.text();
  if (raw.length > 4096) return NextResponse.json({ error: "Request too large" }, { status: 413, headers: noStoreHeaders });
  let parsed: unknown;
  try { parsed = JSON.parse(raw); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400, headers: noStoreHeaders }); }
  const slugs = (parsed as { slugs?: unknown })?.slugs;
  // Canonical school slugs can include punctuation (e.g. miami-(ohio)) or a trailing hyphen.
  // The exact school-directory allowlist below, not a guessed URL regex, decides validity.
  if (!Array.isArray(slugs) || slugs.length > 12 || slugs.some(s => typeof s !== "string" || s.length < 1 || s.length > 128)) {
    return NextResponse.json({ error: "Invalid school selection" }, { status: 400, headers: noStoreHeaders });
  }
  const receipt = request.cookies.get(RECEIPT_COOKIE)?.value;
  if (!receipt || !/^[a-f0-9]{64}$/.test(receipt)) return NextResponse.json({ error: "Pledge receipt missing" }, { status: 401, headers: noStoreHeaders });
  const unique = [...new Set(slugs)];
  if (unique.length) {
    const known = new Set(pledgeSchoolCatalog.map(s => s.slug));
    if (unique.some(slug => !known.has(slug))) return NextResponse.json({ error: "Unrecognized school" }, { status: 400, headers: noStoreHeaders });
  }
  const { data, error } = await devPledgeDb().rpc("ctg_pledge_set_teams_dev", { p_receipt_hash: hashReceipt(receipt), p_slugs: unique });
  if (error || !data?.saved) return NextResponse.json({ error: "Could not save teams" }, { status: 503, headers: noStoreHeaders });
  return NextResponse.json({ saved: true, teams: data.teams }, { headers: noStoreHeaders });
}
