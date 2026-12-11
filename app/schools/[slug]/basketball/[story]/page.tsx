import { notFound } from "next/navigation";
import PilotStory from "@/components/basketball/PilotStory";
import { basketballSchools, hasBasketballCoverage, pilotArticles } from "@/lib/basketball/pilot";
import { teamLabels } from "@/lib/basketball/sports";

export default async function BasketballStory({ params }: { params: Promise<{ slug: string; story: string }> }) {
  const { slug, story } = await params;
  const article = pilotArticles.find((entry) => entry.school === slug && entry.slug === story);
  if (!article || !hasBasketballCoverage(slug)) notFound();
  const school = basketballSchools[slug];
  return <PilotStory {...article} label={teamLabels[article.team]} school={{
    ...school,
    href: `/schools/${slug}#basketball-${article.team}`,
  }} />;
}
