import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PilotStory from "@/components/basketball/PilotStory";
import { basketballSchools, hasBasketballCoverage, pilotArticles } from "@/lib/basketball/pilot";
import { teamLabels } from "@/lib/basketball/sports";

type BasketballStoryProps = { params: Promise<{ slug: string; story: string }> };

export async function generateMetadata({ params }: BasketballStoryProps): Promise<Metadata> {
  const { slug, story } = await params;
  const article = pilotArticles.find((entry) => entry.school === slug && entry.slug === story);
  if (!article || !hasBasketballCoverage(slug)) {
    return { title: "Basketball story not found | Celebrate The Game" };
  }
  return {
    title: `${article.title} | ${basketballSchools[slug].label} ${teamLabels[article.team]} | Celebrate The Game`,
    description: article.deck,
  };
}

export default async function BasketballStory({ params }: BasketballStoryProps) {
  const { slug, story } = await params;
  const article = pilotArticles.find((entry) => entry.school === slug && entry.slug === story);
  if (!article || !hasBasketballCoverage(slug)) notFound();
  const school = basketballSchools[slug];
  return <PilotStory {...article} label={teamLabels[article.team]} school={{
    ...school,
    href: `/schools/${slug}#basketball-${article.team}`,
  }} />;
}
