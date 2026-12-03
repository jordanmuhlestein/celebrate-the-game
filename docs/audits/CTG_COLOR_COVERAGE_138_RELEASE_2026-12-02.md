# Celebrate The Game — 138-School Color Coverage Release Audit

**Prepared:** Dec. 3, 2026

**Working branch:** `work/ctg-color-138-release-2026-12-02`

**Release state:** Prepared for founder review; not pushed, merged or deployed.

## Coverage result

- The reviewed palette registry contains **138 unique school slugs**, with a source-linked profile selection for every school. No color-review hold remains.
- The site story registry covers **138 unique school slugs**: the 50 existing school story entries plus 88 integrated drafts (12 Wave 2, 24 Wave 4, 52 Wave 5).
- A read-only comparison against the live Supabase roster found **138 schools, 138 distinct slugs, and an exact match** between the roster, palette registry, and story registry.
- Comparing the sourced display pair with stored legacy values, **87 schools differ in at least one hex value**, **51 match both stored hexes**, and only 9 records match both values and both exact labels. Many other name differences come from more descriptive official brand names or records listing more than two colors. These are tracked display differences, not missing sources.
- Supabase rows were not changed. The source-reviewed presentation resolver supplies the selected palette on the identified public site surfaces.
- Two-swatch presentations identify a context-specific pair; they do not claim that a school has exactly two official colors or that other recognized colors are invalid.

## Story readiness

| Set | Count | Current disposition |
| --- | ---: | --- |
| Existing published stories | 50 | Retained; no story text replaced by this release |
| Wave 2 | 12 | Publication/source-scope pass complete; no edits needed in this pass |
| Wave 4 | 24 | Founder-approved; integrated as submitted |
| Wave 5 | 52 | Research and independent review complete; NMSU story used as directed; Army story retained with its evidence limits |
| **Total** | **138** | All story routes have entries; no remaining story-level research or revision blocker is recorded for this release |

Research dossiers preserve open historical questions where primary evidence was not located. Those disclosed limits are not release blockers and are not filled with invented explanations.

## Army West Point decision

At the founder’s direction, CTG now displays Army Black `#000000`, Army Gold `#D4BF91`, and Army Gray `#B2B4B3`, following [U.S. Team Colors’ Army West Point page](https://usteamcolors.com/army-west-point-colors/). That is a **nonofficial secondary reference**, which the site says it confirmed against the Black Knights’ SVG logo; CTG labels it accordingly and does not call it an official Academy digital guide. Official 2015 Army Athletics materials remain linked as context. The founder clarified that Army enterprise gold `#FFCC01` is for the military branch, not Army West Point sports, so CTG excludes it from this athletics palette.

## Technical review

- `npx next typegen` completed successfully.
- `npx tsc --noEmit` passed.
- `npm run lint` passed.
- `git diff --check` passed for the code/config changes. Imported research Markdown preserves its existing hard-break spacing.
- `npm run build` compiled the app and completed TypeScript checks, then stopped during page-data collection because this workspace has no `NEXT_PUBLIC_SUPABASE_URL`. The live roster check was completed separately through the connected Supabase read-only SQL tool.
- Review-specific integrity, layout, and rivalry color tests passed: 47 tests, 0 failures.
- Vercel preview deployment is enabled for this exact release branch so the draft PR can be reviewed in the hosted site. Production branch behavior is unchanged; no production deployment, merge, or Supabase write is part of this step.

## Release scope

The shared source-reviewed palette resolver now supplies the school profile, profile identity accents, color-story page, adaptive navbar, directory cards, conference-member cards, rivalry opponent accents, and experience color surfaces. The existing school records remain unchanged. The release updates the presentation layer and story content only.

**Next action:** review the draft PR and its hosted Preview. Production publication still requires a separate final approval after hosted review.
