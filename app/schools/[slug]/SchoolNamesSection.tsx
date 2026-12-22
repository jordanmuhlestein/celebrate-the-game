import { nameFacts, nameStory } from "@/lib/schoolNames";
import { teamNames } from "@/lib/basketball/team-names";
import StoryDisclosure from "./StoryDisclosure";
import styles from "./SchoolColorsSection.module.css";
import extra from "./IdentityStory.module.css";

export default function SchoolNamesSection({ slug, nickname }: { slug: string; nickname?: string | null }) {
  const story = nameStory(slug);
  const facts = nameFacts(slug, nickname);
  if (!facts.length) return null;
  const exceptions = teamNames[slug];
  return (
    <section className={styles.section} aria-labelledby="school-names-title" id="names">
      <p className={styles.eyebrow}>A shared school identity</p>
      <h2 className={styles.title} id="school-names-title">The Names We Cheer</h2>
      <div className={story ? styles.featureGrid : extra.compact}>
        <dl className={extra.facts}>
          {facts.map(({label, value}) => (
            <div key={label}>
              <dt className={styles.groupHeading}>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {story && <div>
          <h3 className={styles.featureHeadline}>{story.subtitle}</h3>
          <p className={styles.featureIntroduction}>{story.opening}</p>
        </div>}
      </div>
      {story ? (
        <StoryDisclosure id="names-story" label="The Names We Cheer">
          {story.sections.map(({heading, paragraphs}) => (
            <div key={heading} className={heading === "Legend Has It" ? extra.legend : undefined}>
              {heading && <h3 tabIndex={-1} id={`names-${heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`}>{heading}</h3>}
              {paragraphs.map((text) => <p key={text}>{text}</p>)}
            </div>
          ))}
          <h3>Sources</h3>
          <ol>{story.sources.map(({title, href}) => <li key={href}><a href={href}>{title}</a></li>)}</ol>
        </StoryDisclosure>
      ) : exceptions && (
        <div className={extra.references}>
          {exceptions.men && <a href={exceptions.men.source}>Men’s basketball source</a>}
          {exceptions.women && <a href={exceptions.women.source}>Women’s basketball source</a>}
        </div>
      )}
    </section>
  );
}
