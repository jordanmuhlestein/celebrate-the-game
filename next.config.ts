import type { NextConfig } from "next";
import { resolve } from "node:path";

const vercelProduction = process.env.VERCEL_ENV === "production";
const fixturePreview =
  process.env.CTG_PREVIEW_FIXTURES === "1" ||
  process.env.VERCEL_ENV === "preview" ||
  (process.env.VERCEL === "1" && !vercelProduction);

const bucketListAuthHost = "https://wkgyajmdxygnbfwxdgrz.supabase.co";
const bucketListAuthPreview = fixturePreview &&
  process.env.VERCEL_GIT_COMMIT_REF === "feature/experiences-bucket-list" &&
  process.env.NEXT_PUBLIC_CTG_BUCKET_LIST_SYNC === "1" &&
  process.env.NEXT_PUBLIC_CTG_BUCKET_LIST_SUPABASE_URL === bucketListAuthHost &&
  /^sb_publishable_[A-Za-z0-9_-]+$/.test(process.env.NEXT_PUBLIC_CTG_BUCKET_LIST_SUPABASE_KEY ?? "");
const allowedPreviewKeys = bucketListAuthPreview ? new Set([
  "NEXT_PUBLIC_CTG_BUCKET_LIST_SUPABASE_URL",
  "NEXT_PUBLIC_CTG_BUCKET_LIST_SUPABASE_KEY",
]) : new Set<string>();

if (fixturePreview && vercelProduction) {
  throw new Error("Fixture mode cannot be used for a Vercel Production build.");
}

if (
  fixturePreview &&
  Object.keys(process.env).some(
    (key) => /SUPABASE|^(?:POSTGRES|DATABASE)_/i.test(key) && process.env[key] && !allowedPreviewKeys.has(key),
  )
) {
  throw new Error("Fixture mode requires a build environment without database credentials.");
}

const bucketListFixtureAlias: Record<string, string> = bucketListAuthPreview
  ? {}
  : { "@/lib/bucket-list/client": "./lib/bucket-list/fixture-client.ts" };
const fixtureModule = "./lib/preview/fixture-client.ts";
const contributorStub = "./lib/contributions/fixture-intake.ts";
const pledgeStub = "./lib/pledge/fixture-development.ts";
const pledgeCountStub = "./lib/pledge/fixture-production-count.ts";
const pledgeWriteStub = "./lib/pledge/fixture-production-write.ts";

const nextConfig: NextConfig = {
  // The American Conference's canonical route uses its established AAC slug.
  // Keep older/editorial name-based links working after the 2025 rebrand.
  async redirects() {
    return [
      {
        source: "/schools/san-jose-state/:path*",
        destination: "/schools/san-jose-state-/:path*",
        permanent: true,
      },
      {
        source: "/conferences/american",
        destination: "/conferences/aac",
        permanent: true,
      },
      {
        source: "/conferences/american-conference",
        destination: "/conferences/aac",
        permanent: true,
      },
      {
        source: "/conferences/american-athletic-conference",
        destination: "/conferences/aac",
        permanent: true,
      },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  env: {
    NEXT_PUBLIC_CTG_FIXTURE_MODE: fixturePreview ? "1" : "0",
    NEXT_PUBLIC_CTG_BUCKET_LIST_AUTH_PREVIEW: bucketListAuthPreview ? "1" : "0",
  },
  ...(fixturePreview && {
    turbopack: { resolveAlias: { ...bucketListFixtureAlias, "@/lib/supabase": fixtureModule, "@/lib/contributions/intake": contributorStub, "@/lib/pledge/development": pledgeStub, "@/lib/pledge/production-count": pledgeCountStub, "@/lib/pledge/production-write": pledgeWriteStub } },
    webpack(config) {
      for (const [name, file] of Object.entries(bucketListFixtureAlias)) {
        config.resolve.alias[name] = resolve(file);
      }
      config.resolve.alias["@/lib/supabase"] = resolve(fixtureModule);
      config.resolve.alias["@/lib/contributions/intake"] = resolve(contributorStub);
      config.resolve.alias["@/lib/pledge/development"] = resolve(pledgeStub);
      config.resolve.alias["@/lib/pledge/production-count"] = resolve(pledgeCountStub);
      config.resolve.alias["@/lib/pledge/production-write"] = resolve(pledgeWriteStub);
      return config;
    },
    async headers() {
      return [
        {
          source: "/:path*",
          headers: [
            {
              key: "Content-Security-Policy",
              value: [
                "default-src 'self'",
                "script-src 'self' 'unsafe-inline'",
                "style-src 'self' 'unsafe-inline'",
                bucketListAuthPreview ? `connect-src 'self' ${bucketListAuthHost}` : "connect-src 'self'",
                "form-action 'none'",
                "img-src 'self' data:",
                "frame-src 'none'",
                "object-src 'none'",
                "base-uri 'self'",
              ].join("; "),
            },
            { key: "X-Robots-Tag", value: "noindex, nofollow" },
          ],
        },
      ];
    },
  }),
};

export default nextConfig;
