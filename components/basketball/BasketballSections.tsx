import Link from "next/link";
import { hasBasketballCoverage, basketballTeams, pilotArticles, pilotExperiences } from "@/lib/basketball/pilot";
import { footballPilots } from "@/lib/basketball/football";
import { returningBasketballExperiences, returningFootball, teamRivalries } from "@/lib/basketball/lineup";
import { basketballRivalryId, teamLabels } from "@/lib/basketball/sports";
import type { SchoolExperienceItem } from "@/components/experiences/SchoolExperienceDiscovery";
import { teamNames } from "@/lib/basketball/team-names";
import styles from "./BasketballSections.module.css";

const identityLinks: Record<string, Record<string, string>> = {
  tennessee: { "basketball-women": "names-the-lady-vols" },
  "penn-state": { "basketball-women": "names-meet-the-lady-lions" },
  hawaii: { "basketball-women": "names-the-rainbow-wahine" },
  "nevada---las-vegas": {
    "basketball-men": "names-the-runnin-rebels-and-lady-rebels",
    "basketball-women": "names-the-runnin-rebels-and-lady-rebels",
  },
  wyoming: { "basketball-women": "names-cheering-for-the-cowgirls" },
  "oklahoma-state": { "basketball-women": "names-meet-the-cowgirls" },
  "university-of-montana": { "basketball-women": "names-meet-the-lady-griz" },
  "texas-tech": { "basketball-women": "names-meet-the-lady-raiders" },
  georgia: { "basketball-women": "names-a-lady-bulldog-on-both-sides-of-the-court" },
  utah: { "basketball-men": "names-where-the-running-comes-in" },
};

export function getSchoolSportSections(slug: string, experiences: SchoolExperienceItem[]) {
  const football = footballPilots[slug];
  const existingFootball = returningFootball[slug];
  const story = experiences.find((item) => item.experience_slug === existingFootball?.feature);
  const tradition = experiences.find((item) => item.experience_slug === existingFootball?.experience);
  const matchup = `/rivalries/${basketballRivalryId}`;
  const sections = [
    ...(football ? [{
      id: "football", teamName: undefined, label: "Football", title: football.feature.title, deck: football.feature.deck,
      href: `/experiences/${football.feature.slug}`,
      links: [
        { href: `#${football.experience.id}`, label: `${football.experience.title} ↓` },
        {
          href: slug === "north-carolina" ? "#north-carolina-old-well" : "#school-experiences-heading",
          label: slug === "north-carolina" ? "Visit the Old Well ↓" : "More campus traditions ↓",
        },
        { href: `${matchup}#victory-bell`, label: "The Victory Bell →" },
      ],
    }] : story && existingFootball ? [{
      id: "football", teamName: undefined, label: "Football", title: story.experience_name, deck: story.short_description,
      href: `/experiences/${story.experience_slug}`,
      links: [
        { href: `#${tradition?.experience_slug ?? "school-experiences-heading"}`, label: `${tradition?.experience_name ?? "Game-day traditions"} ↓` },
        ...(existingFootball.rivalry && existingFootball.title ? [{ href: `/rivalries/${existingFootball.rivalry}`, label: `${existingFootball.title} →` }] : []),
      ],
    }] : []),
    ...basketballTeams.flatMap((team) => {
      const article = pilotArticles.find((entry) => entry.school === slug && entry.team === team);
      if (!article) return [];
      const identity = teamNames[slug]?.[team];
      const rivalry = teamRivalries[slug];
      const rivalries = Array.isArray(rivalry) ? rivalry : rivalry ? [rivalry] : [];
      return [{
        id: `basketball-${team}`, label: teamLabels[team], teamName: identity?.name,
        title: article.title, deck: identity?.deck ?? article.deck,
        href: `/schools/${slug}/basketball/${article.slug}`,
        links: [
          ...experiences.filter((entry) => returningBasketballExperiences[entry.experience_slug]?.sports.includes(team))
            .map((entry) => ({ href: `#${entry.experience_slug}`, label: `${entry.experience_name} ↓` })),
          ...pilotExperiences.filter((entry) => entry.school === slug && entry.sports.includes(team)).map((entry) =>
            ({ href: `#${entry.id}`, label: `${entry.title} ↓` })),
          ...rivalries.filter((entry) => entry.teams.includes(team) && (!entry.schools || entry.schools.every(hasBasketballCoverage)))
            .map((entry) => ({ href: `/rivalries/${entry.id}${entry.standalone ? "" : `#basketball-${team}`}`, label: `${entry.name} →` })),
        ],
      }];
    }),
  ];
  return sections;
}

export default function BasketballSections({ slug, experiences }: { slug: string; experiences: SchoolExperienceItem[] }) {
  const identityLink = identityLinks[slug];
  const sections = getSchoolSportSections(slug, experiences);
  if (!sections.length) return null;
  return <div className={styles.sections}>
    {sections.map(({ id, label, teamName, title, deck, href, links }) => (
      <section key={id} id={id} className={styles.section} aria-labelledby={`${id}-heading`}>
        <h2 id={`${id}-heading`}>{label}</h2>
        {teamName && <p className={styles.teamName}>
          {identityLink?.[id]
            ? <a href={`#${identityLink[id]}`} className="underline underline-offset-4">{teamName} <span aria-hidden="true">↓</span><span className="sr-only"> — name history</span></a>
            : teamName}
        </p>}
        <h3><Link href={href}>{title}</Link></h3>
        <p>{deck}</p>
        <ul className={styles.links}>{links.map((link) =>
          <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
        )}</ul>
      </section>
    ))}
  </div>;
}
