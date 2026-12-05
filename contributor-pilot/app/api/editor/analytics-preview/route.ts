import { NextRequest } from "next/server";
import { requireFounder, responseError, noStore } from "../../../../lib/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Isolated, founder-only visual prototype. All values are deterministic fiction.
 * No pageview collection, provider API calls, analytics database, or writes.
 */
export async function GET(req: NextRequest) {
  try {
    await requireFounder(req);
    const requested = new URL(req.url).searchParams.get("days");
    const days = requested === "7" || requested === "90" ? Number(requested) : 30;
    const multiplier = days === 7 ? 0.26 : days === 90 ? 2.74 : 1;
    const round = (n: number) => Math.round(n * multiplier);

    return Response.json({
      source: "sample",
      notice: "ILLUSTRATIVE DATA ONLY — not actual visitor analytics.",
      days,
      summary: [
        { label: "Unique visitors", value: round(2846), change: "+18%" },
        { label: "Page views", value: round(9472), change: "+24%" },
        { label: "Schools explored", value: 126, change: "of 138" },
        { label: "Pages per visit", value: 3.3, change: "illustrative" },
      ],
      traffic: [280, 330, 310, 395, 360, 445, 400, 485, 465, 570, 520, 635].map(round),
      schools: [
        { name: "BYU", views: round(704) },
        { name: "Ohio State", views: round(592) },
        { name: "Alabama", views: round(478) },
        { name: "Oregon", views: round(391) },
        { name: "Notre Dame", views: round(340) },
      ],
      rivalries: [
        { name: "Holy War", views: round(438) },
        { name: "Iron Bowl", views: round(371) },
        { name: "The Game", views: round(309) },
        { name: "Red River Rivalry", views: round(276) },
      ],
      channels: [
        { name: "Search engines", share: 44 },
        { name: "Direct", share: 32 },
        { name: "Social", share: 16 },
        { name: "Other", share: 8 },
      ],
      devices: [
        { name: "Mobile", share: 61 },
        { name: "Desktop", share: 35 },
        { name: "Tablet", share: 4 },
      ],
      discovery: {
        multiSchoolShare: 41,
        rivalryToSchoolShare: 28,
        articleToRelatedShare: 19,
        path: ["Homepage", "BYU", "Utah", "Holy War"],
      },
    }, { headers: noStore });
  } catch (error) {
    return responseError(error);
  }
}
