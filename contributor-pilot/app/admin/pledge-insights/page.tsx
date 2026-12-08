import type { Metadata } from "next";
import PledgeInsightsClient from "./PledgeInsightsClient";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Founder Pledge Insights | Celebrate The Game",
  robots: { index: false, follow: false },
};

/** Route can render sign-in, but all data comes from a founder-checked API. */
export default function PledgeInsightsPage() {
  return <PledgeInsightsClient />;
}
