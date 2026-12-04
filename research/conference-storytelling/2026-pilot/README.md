# Conference storytelling pilot

**Status:** Pilot package assembled for founder review; all research and implementation remain draft-only.  
**Scope:** ACC, Pac-12, Mountain West and American Conference.  
**Membership reference period:** 2026–27 academic year (checked Dec. 4, 2026).

## Files

- `current-state-and-technical-audit.md` — live-page and database findings plus implementation constraints.
- `membership-audit.md` — pilot membership rosters and the distinctions required by the conference directory.
- `color-audit.md` — official brand-guide values and unresolved color-origin questions.
- `<conference>/research-dossier.md` — conference-specific chronology, claim-level evidence, and source limitations.
- `<conference>/publication-brief.md` — three article concepts, hooks, and cross-linking plans per conference.
- `<conference>/independent-fact-audit.md` — claim-by-claim review separate from the drafts’ self-reviews.
- `<conference>/articles-and-review.md` — three complete original drafts (300–500 words each) and author self-reviews.

## Publication status

Twelve complete article drafts are included: three each for the ACC, Pac-12, Mountain West, and American Conference. Each draft has a linked Sources section and an author self-review; each conference also has a separate independent claim audit. These are editorial drafts only. No conference feature articles have been published or written into production data, and no Supabase migration has been applied.

## Review exceptions before publication

- The Pac-12 archive describes Washington State’s January 1916 Rose Bowl as the conference’s first Rose Bowl win, while the same archive says conference play began in 1916 and WSU joined in 1917. The draft preserves the WSU achievement and discloses the chronology conflict; an editor should decide whether to retain the archive’s “conference first” wording at all.
- The exact digital hex value for Pac-12 Silver Gray could not be reliably extracted from the official PDF. Black and white are verified; silver remains an unrendered accent in the prototype.
- The reviewed American Conference 2025 brand launch does not publish exact colors. Its existing database swatches are labeled provisional; obtain the current brand standards before treating them as official.
- The local production build compiles and type-checks, but page-data collection fails because the build environment has no Supabase URL/key. This also affects existing school/conference routes. No production credentials were added to the local build.
- The pilot membership data is a static, season-labeled fixture. The development Supabase project has no tables, so a migration is not safe to implement or test yet.
