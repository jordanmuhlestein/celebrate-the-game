import { NextRequest, NextResponse } from "next/server";
import { developmentPledgeEnabled, devPledgeDb, hashReceipt, noStoreHeaders, RECEIPT_COOKIE, sameOrigin } from "@/lib/pledge/development";
import { supabase } from "@/lib/supabase";

export const runtime = "nodejs";
export async function POST(request: NextRequest) {
  if (!developmentPledgeEnabled()) return NextResponse.json({ error: "Not available" }, { status: 503, headers: noStoreHeaders });
  if (!sameOrigin(request)) return NextResponse.json({ error: "Origin not allowed" }, { status: 403, headers: noStoreHeaders });
  const raw = await request.text();
  if (raw.length > 4096) return NextResponse.json({ error: "Request too large" }, { status: 413, headers: noStoreHeaders });
  let parsed: unknown;
  try { parsed = JSON.parse(raw); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400, headers: noStoreHeaders }); }
  const slugs = (parsed as { slugs?: unknown })?.slugs;
  if (!Array.isArray(slugs) || slugs.length > 12 || slugs.some(s => typeof s !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s))) {
    return NextResponse.json({ error: "Invalid school selection" }, { status: 400, headers: noStoreHeaders });
  }
  const receipt = request.cookies.get(RECEIPT_COOKIE)?.value;
  if (!receipt || !/^[a-f0-9]{64}$/.test(receipt)) return NextResponse.json({ error: "Pledge receipt missing" }, { status: 401, headers: noStoreHeaders });
  const unique = [...new Set(slugs)];
  if (unique.length) {
    const { data, error } = await supabase.from("schools").select("SchoolSlug").in("SchoolSlug", unique);
    if (error || data?.length !== unique.length) return NextResponse.json({ error: "Unrecognized school" }, { status: 400, headers: noStoreHeaders });
  }
  const { data, error } = await devPledgeDb().rpc("ctg_pledge_set_teams_dev", { p_receipt_hash: hashReceipt(receipt), p_slugs: unique });
  if (error || !data?.saved) return NextResponse.json({ error: "Could not save teams" }, { status: 503, headers: noStoreHeaders });
  return NextResponse.json({ saved: true, teams: data.teams }, { headers: noStoreHeaders });
}
