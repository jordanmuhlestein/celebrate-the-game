import { createClient } from "@supabase/supabase-js";
import { rehearsalEnabled, rehearsalKey, rehearsalOrigin, rehearsalSupabase } from "../../../../lib/founder-rehearsal";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const response = (status: number, result: object) =>
    Response.json(result, { status, headers: { "Cache-Control": "private, no-store" } });
  const founder = process.env.CTG_REHEARSAL_FOUNDER_ID;
  const service = process.env.CTG_CONTRIBUTOR_DEV_SERVICE_ROLE_KEY;
  if (!rehearsalEnabled() || new URL(req.url).origin !== rehearsalOrigin || !rehearsalKey || !founder || !service) {
    return response(404, { error: "Founder rehearsal is unavailable." });
  }
  const token = req.headers.get("authorization")?.match(/^Bearer ([A-Za-z0-9_.-]+)$/)?.[1];
  if (!token) return response(401, { error: "Google sign-in is required." });
  const client = (key: string) => createClient(rehearsalSupabase, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: { user }, error } = await client(rehearsalKey).auth.getUser(token);
  if (error || !user) return response(401, { error: "The Google session could not be verified." });
  if (user.id !== founder || !user.email_confirmed_at || !user.identities?.some(i => i.provider === "google")) {
    return response(403, { error: "This Google account is not approved for the founder rehearsal." });
  }
  const db = client(service);
  const [settings, queue] = await Promise.all([
    db.from("ctg_photo_launch_settings").select("paused").eq("id", 1).single(),
    db.from("ctg_photo_founder_ready").select("photo_id", { head: true, count: "exact" }),
  ]);
  if (settings.error || settings.data?.paused !== true || queue.error || queue.count !== 0) {
    return response(503, { error: "The rehearsal requires paused intake and an empty photo queue." });
  }
  return response(200, { founderVerified: true, publicIntakePaused: true, reviewQueueCount: 0 });
}
