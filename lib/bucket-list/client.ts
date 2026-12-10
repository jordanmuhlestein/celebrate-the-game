import { createClient } from "@supabase/supabase-js";

const accountEnabled = process.env.NEXT_PUBLIC_CTG_BUCKET_LIST_SYNC === "1" &&
  (process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE !== "1" ||
    process.env.NEXT_PUBLIC_CTG_BUCKET_LIST_AUTH_PREVIEW === "1");
const url = process.env.NEXT_PUBLIC_CTG_BUCKET_LIST_SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_CTG_BUCKET_LIST_SUPABASE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const bucketListClient = accountEnabled && url && key ? createClient(url, key, {
  auth: { storageKey: "ctg-fan-bucket-list-auth", flowType: "pkce" },
}) : null;
