import styles from "./PledgeScoreboard.module.css";

type Segment = "a" | "b" | "c" | "d" | "e" | "f" | "g";
const active: Record<string, readonly Segment[]> = {
  "0": ["a","b","c","d","e","f"],
  "1": ["b","c"],
  "2": ["a","b","g","e","d"],
  "3": ["a","b","g","c","d"],
  "4": ["f","g","b","c"],
  "5": ["a","f","g","c","d"],
  "6": ["a","f","g","e","c","d"],
  "7": ["a","b","c"],
  "8": ["a","b","c","d","e","f","g"],
  "9": ["a","b","c","d","f","g"],
};
const segments: { id: Segment; points: string }[] = [
  { id: "a", points: "12,4 48,4 42,11 18,11" },
  { id: "b", points: "52,7 57,13 57,43 50,49 47,42 47,17" },
  { id: "c", points: "50,53 57,59 57,88 52,94 47,83 47,61" },
  { id: "d", points: "18,89 42,89 48,96 12,96" },
  { id: "e", points: "3,59 10,53 13,61 13,83 8,94 3,88" },
  { id: "f", points: "8,7 13,17 13,42 10,49 3,43 3,13" },
  { id: "g", points: "16,46 44,46 50,50 44,54 16,54 10,50" },
];

/**
 * Accessible, intrinsically static scoreboard. No flashing, ticking or audio
 * except a brief CSS-only illumination when a *recorded* count rises.
 * No private identity or favorite-school data is rendered.
 */
export default function PledgeScoreboard({
  count, pulseNonce, preview,
}: {
  count: number | null;
  pulseNonce: number;
  preview: boolean;
}) {
  const valid = count !== null && Number.isSafeInteger(count) && count >= 0;
  const digits = valid ? String(count).padStart(6, "0") : "------";
  const aria = valid
    ? `${count.toLocaleString("en-US")} online pledges recorded`
    : "Pledge scoreboard preview; the live total is not available yet";

  return <section className={styles.section} aria-labelledby="pledge-scoreboard-heading">
    <div className={styles.frame}>
      <div className={styles.frameTop}>
        <span>CELEBRATE THE GAME</span>
        <span aria-hidden="true" className={styles.pennant}>◆</span>
        <span>WELCOME EVERY FAN</span>
      </div>
      <h2 id="pledge-scoreboard-heading" className={styles.label}>PLEDGES TAKEN</h2>
      <div className={styles.display} role="img" aria-label={aria}>
        <div key={pulseNonce} className={pulseNonce > 0 && valid ? styles.pulse : styles.digits}>
          {digits.split("").map((digit, index) =>
            <svg aria-hidden="true" key={index} className={styles.digit} viewBox="0 0 60 100">
              {segments
                .filter(segment => digit !== "-" || segment.id === "g")
                .map(segment =>
                  <polygon key={segment.id}
                    className={active[digit]?.includes(segment.id) || digit === "-"
                      ? styles.on : styles.off}
                    points={segment.points} />)}
            </svg>
          )}
        </div>
      </div>
      <div className={styles.frameBottom}>EVERY PLEDGE IS A PROMISE TO CELEBRATE THE GAME</div>
    </div>
    <p className={styles.caption}>
      {preview
        ? "Design preview only. Pledge recording and the live count are not enabled."
        : valid
          ? "Live total of recorded pledges. One browser may represent more than one person, so this is not a verified count of unique fans."
          : "The recorded pledge total is temporarily unavailable."}
    </p>
  </section>;
}
