import type { NextRequest } from "next/server";
import { contributionDb, noStore, requireIntakeConfiguration } from "@/lib/contributions/intake";
import { mailIsConfigured, sendEditorialEmail, summarizeEditorialQueue, type QueueItemForDigest } from "@/lib/contributions/editor-notifications";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// UTC schedule: Friday 16:00 UTC (9am MST / 10am MDT).
// Vercel Cron only invokes Production. Never allow preview/database crossover.
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || secret.length < 24 ||
      req.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401, headers: noStore });
  }
  if (!mailIsConfigured()) {
    return Response.json({ error: "Editorial email notifications are not configured." },
      { status: 503, headers: noStore });
  }
  try {
    const now = new Date();
    // Only send on Friday UTC; do not allow ad-hoc invocations on other days.
    if (now.getUTCDay() !== 5) {
      return Response.json({ error: "Not a Friday digest window." }, { status: 409, headers: noStore });
    }
    const config = requireIntakeConfiguration(process.env, { allowPaused: true });
    const { data, error } = await contributionDb(config).rpc("ctg_pilot_editor_queue", { p_limit: 70 });
    if (error || !Array.isArray(data)) throw new Error("Private queue unavailable");
    const items = data as QueueItemForDigest[];
    const counts = summarizeEditorialQueue(items, now);
    const date = now.toISOString().slice(0, 10);
    await sendEditorialEmail({
      subject: "Celebrate The Game — Friday editorial roundup",
      text: [
        "Your weekly Celebrate The Game editorial summary:",
        "",
        `Received in the last seven days: ${counts.newThisWeek}`,
        `Awaiting review: ${counts.awaiting}`,
        `Needs follow-up: ${counts.followUp}`,
        `Ready for drafting: ${counts.drafting}`,
        "",
        "Counts cover the 70 most recent queue items. Visit the private dashboard for the complete history.",
        "Review securely: https://editor.celebratethegame.org/admin",
        "No contribution has been automatically published.",
      ].join("\n"),
      idempotencyKey: `ctg-friday-${date}`,
    });
    return Response.json({ sent: true }, { headers: noStore });
  } catch {
    console.error("CTG weekly editor digest failed");
    return Response.json({ error: "Digest delivery failed." }, { status: 503, headers: noStore });
  }
}
