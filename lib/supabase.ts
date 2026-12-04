import { createClient } from '@supabase/supabase-js'
import type { SupabaseClient } from '@supabase/supabase-js'

let supabaseClient: SupabaseClient | null = null;

/** Create the live database client only when a request actually needs it. */
export function getSupabase(): SupabaseClient {
  if (process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1") {
    throw new Error("The live database client is unavailable in fixture mode.");
  }

  if (!supabaseClient) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !anonKey) {
      throw new Error("Supabase URL and anon key are required for database access.");
    }

    supabaseClient = createClient(url, anonKey);
  }

  return supabaseClient;
}
