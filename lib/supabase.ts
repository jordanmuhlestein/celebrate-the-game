import { createClient } from '@supabase/supabase-js'

if (process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1") {
  throw new Error("The live database client is unavailable in fixture mode.");
}

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
