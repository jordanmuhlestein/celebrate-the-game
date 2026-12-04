import type { NextConfig } from "next";

// Only this standalone editor project can build for Vercel Production.
// This is a *build-time* boundary, not permission to access contributors.
// Runtime writes and reads remain denied unless both explicit enable flags
// and the founder-only Google allowlist pass contributor-pilot/lib/server.ts.
if (process.env.VERCEL_ENV === "production") {
  const p=process.env;
  if (p.CTG_CONTRIBUTOR_EDITOR_ORIGIN !== "https://editor.celebratethegame.org" ||
      p.CTG_CONTRIBUTOR_PILOT_ORIGIN !== "https://editor.celebratethegame.org" ||
      p.CTG_CONTRIBUTOR_TARGET !== "development" ||
      p.NEXT_PUBLIC_CTG_DEV_SUPABASE_URL !== "https://wkgyajmdxygnbfwxdgrz.supabase.co" ||
      !["0","1"].includes(p.CTG_EDITOR_PRODUCTION_ENABLED || "") ||
      !["0","1"].includes(p.CTG_CONTRIBUTOR_PILOT_ENABLED || "") ||
      p.CTG_CONTRIBUTOR_PHOTOS_ENABLED !== "0" ||
      p.NEXT_PUBLIC_CTG_PILOT_PHOTOS !== "0") {
    throw new Error("Only a separately configured, photo-disabled CTG founder editor can build as Vercel Production.");
  }
}
if (process.env.CTG_PREVIEW_FIXTURES === "1" ||
    process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1") {
  throw new Error("Writable contributor pilot may not run in the legacy read-only fixture build.");
}
if (process.env.NEXT_PUBLIC_CTG_DEV_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_CTG_DEV_SUPABASE_URL !== "https://wkgyajmdxygnbfwxdgrz.supabase.co") {
  throw new Error("The pilot can only target the isolated CTG development project.");
}
const config: NextConfig = {
  async headers() {
    return [{source:"/:path*",headers:[
      {key:"X-Robots-Tag",value:"noindex, nofollow"},
      {key:"X-Content-Type-Options",value:"nosniff"},
      {key:"Referrer-Policy",value:"no-referrer"},
      {key:"Cache-Control",value:"private, no-store"}
    ]}];
  }
};
export default config;
