import styles from "./SchoolProfileOpening.module.css";

type SectionLink = { id: string; label: string };

export default function SchoolProfileNavigation({ names, traditions, aroundTown, sports, rivalries }: {
  names: boolean;
  traditions: boolean;
  aroundTown: boolean;
  sports: SectionLink[];
  rivalries: boolean;
}) {
  const groups = [
    { label: "School & culture", links: [
      { id: "school-colors-title", label: "The Colors We Wear" },
      ...(names ? [{ id: "school-names-title", label: "The Names We Cheer" }] : []),
      ...(traditions ? [{ id: "school-experiences-heading", label: "Traditions on Campus" }] : []),
      ...(aroundTown ? [{ id: "school-off-campus", label: "Around Town" }] : []),
    ] },
    { label: "Sports & rivalries", links: [
      ...sports,
      ...(rivalries ? [{ id: "school-rivalries-title", label: "Rivalries" }] : []),
    ] },
  ].filter(group => group.links.length);
  return <nav className={styles.profileNavigation} aria-label="On this school page">
    {groups.map(({ label, links }) => (
      <div className={styles.navigationGroup} key={label}>
        <p className={styles.navigationLabel}>{label}</p>
        <ul className={styles.navigationLinks} aria-label={label}>
          {links.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label} <span aria-hidden="true">↓</span></a></li>)}
        </ul>
      </div>
    ))}
  </nav>;
}
