import type { Metadata } from "next";
import { fixtureTables } from "@/lib/preview/fixtures";
import PledgeExperience from "./PledgeExperience";
import { developmentPledgeEnabled } from "@/lib/pledge/development";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Take the Celebrate The Game Pledge | Celebrate The Game",
  description: "A simple promise to cheer for the teams you love, welcome every fan, and celebrate the game.",
};
type SchoolOption = { slug: string; name: string };
async function schoolOptions(): Promise<SchoolOption[]> {
  if (process.env.CTG_PREVIEW_FIXTURES === "1" || process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1" || developmentPledgeEnabled()) {
    return fixtureTables.schools.map(s => ({ slug: s.SchoolSlug, name: s.SchoolName })).sort((a,b) => a.name.localeCompare(b.name));
  }
  try {
    const { supabase } = await import("@/lib/supabase");
    const { data, error } = await supabase.from("schools").select("SchoolSlug,SchoolName").order("SchoolName");
    if (error) throw error;
    return (data ?? []).filter(s => Boolean(s.SchoolSlug)).map(s => ({ slug: s.SchoolSlug!, name: s.SchoolName ?? s.SchoolSlug! }));
  } catch (error) { console.error("Pledge school options unavailable", error); return []; }
}
export default async function PledgePage() {
  const fixture = process.env.CTG_PREVIEW_FIXTURES === "1" || process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1";
  const developmentEnabled = !fixture && developmentPledgeEnabled();
  return <PledgeExperience schools={await schoolOptions()} developmentEnabled={developmentEnabled} />;
}
