import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ModerationPilot from "./ModerationPilot";

export const metadata: Metadata = {
  title: "Moderation preview | Celebrate The Game",
  robots: { index: false, follow: false },
};

/**
 * NOT an authenticated admin dashboard. A synthetic, read-only design preview
 * which is inaccessible outside explicitly isolated fixture mode.
 */
export default function ModerationPreviewPage() {
  if (process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE !== "1") notFound();
  return <ModerationPilot />;
}
