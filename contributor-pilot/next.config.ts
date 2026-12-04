import type { NextConfig } from "next";

if (process.env.VERCEL_ENV === "production") {
  throw new Error("The isolated CTG contributor pilot may never deploy as Vercel Production.");
}
if (process.env.CTG_CONTRIBUTOR_PUBLIC_INTAKE_ONLY === "1" &&
    (process.env.VERCEL_ENV !== "preview" || process.env.CTG_CONTRIBUTOR_PHOTOS_ENABLED === "1")) {
  throw new Error("The public invitation surface must be a photo-disabled Vercel Preview only.");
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
