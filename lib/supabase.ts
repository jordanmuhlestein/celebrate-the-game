import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/** No live network client is constructed during import or static build analysis. */
let liveClient: SupabaseClient | undefined;

export function getSupabase(): SupabaseClient {
  if (process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1") {
    throw new Error("The live database client is unavailable in fixture mode.");
  }

  if (!liveClient) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) {
      throw new Error("Supabase URL and anonymous key are required for live database access.");
    }
    liveClient = createClient(url, key);
  }

  return liveClient;
}
