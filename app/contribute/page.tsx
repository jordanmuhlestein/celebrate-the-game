import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ContributorPilot from "./ContributorPilot";

export const metadata: Metadata = {
  title: "Contribute | Celebrate The Game",
  description: "Help tell the stories, traditions, and moments that make every school special.",
  robots: { index: false, follow: false },
};

/**
 * Fail closed: never expose the unfinished contribution route on production.
 * Fixture-only pilots contain no live writes or uploaded assets.
 */
export default function ContributePage() {
  if (process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE !== "1") notFound();
  return <ContributorPilot />;
}
