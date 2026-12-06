import FounderAnalyticsClient from "./analytics-client";

export const dynamic = "force-dynamic";

/**
 * Visual-only review mode is doubly gated: a Vercel Preview environment
 * and an explicit branch-specific nonsecret flag. Production never opts in.
 * It exposes *only* local fictional statistics, behind Vercel project SSO.
 * The real analytics API remains founder-only regardless of this flag.
 */
export default function FounderAnalyticsPage() {
  const demoOnly = process.env.VERCEL_ENV === "preview" &&
    process.env.CTG_ANALYTICS_PREVIEW_FIXTURE === "1";
  return <FounderAnalyticsClient demoOnly={demoOnly} />;
}
