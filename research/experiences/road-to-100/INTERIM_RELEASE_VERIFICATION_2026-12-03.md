# Road to 100 — Interim Release Verification (December 3, 2026)

**Scope:** One approved bonus experience for existing Fresno State. The 16-school, 48-article tranche is **not complete and not published**.

- Before insertion: 339 active Experiences, 84 covered schools, maximum experience ID 463, zero duplicates of proposed slug.
- The one guarded transaction inserted Fresno State experience **464**, school **113**, slug `fresno-state-red-tractor-entrance`.
- After insertion (independent read query): 340 active Experiences, 84 schools, exactly one active tractor record.
- Record is 2,345 characters across eight separate paragraphs, 378 prose words, HTTPS official Fresno State source, image URL NULL.
- Official contemporaneous Fresno State Athletics announcement: https://gobulldogs.com/news/2026/9/11/fresno-state-football-game-day-know-before-you-go. The September 11 article states a red tractor leads the team onto the field for the 2026 entrance, honoring the Central Valley's agricultural roots.
- Independent November 21 contemporaneous video: https://www.coloradoan.com/videos/sports/csu/football/2026/11/21/fresno-states-tractor-entrance-to-lead-football-team-onto-the-field/92906668007/.
- No logos, music, lyrics, or third-party image assets inserted. Existing Fresno State Experience IDs 425–427 untouched.
- Production rollback, only after checking exact ID and dependencies: deactivate **experience_id 464**, not all Fresno experiences. This was not executed.
- Browser-style site verification still needs to confirm the public route renders and school profile links; database insertion success alone does not guarantee CDN rendering.

## Next work
The 16-school tranche's selection/source register is in `SELECTION_AND_RELEASE_GATES.md`. Its 48 new articles still require research, drafting, independent audit, staging, guarded database publication, and live QA. Do not misrepresent this milestone as having reached 100 schools yet.
