# Celebrate The Game — Big 12 color-history batch 2 implementation

**Prepared:** November 28, 2026
**Local baseline:** `1716fc2` (`design/ctg-school-profiles`)
**Status:** Uncommitted, unpublished development candidate; owner's editorial and visual review pending

## Scope

Four university-specific articles were transcribed from the November 27, 2026 reviewed publication briefs and integrated into the existing Next.js route `/schools/[slug]/colors`. The existing profile section automatically surfaces a story teaser for each added slug. No layout, shared navigation, school-profile hero, feedback control, Supabase record, package version, or unrelated article was changed.

| School | Route | Article | Profile/story swatches |
|---|---|---|---|
| University of Colorado Boulder | `/schools/colorado/colors` | *Where Colorado’s Silver and Gold Went* | Black `#000000`; CU Gold `#CFB87C` |
| University of Kansas | `/schools/kansas/colors` | *The Colors That Fit Kansas’ Song* | Crimson `#E8000D`; Kansas Blue `#0051BA` |
| Kansas State University | `/schools/kansas-state/colors` | *The Many Lives of Kansas State Purple* | Royal Purple `#512888`; White `#FFFFFF` (traditional companion) |
| Iowa State University | `/schools/iowa-state/colors` | *What Iowa State Put on a Sweater* | Cardinal `#C8102E`; Gold `#F1BE48` |

## Color sourcing and historical distinctions

- **Colorado:** Contemporary brand colors and values are published by [CU Boulder Integrated Marketing and Communications](https://www.colorado.edu/imc/cu-boulder-brand/visual-identity). The story independently explains historic silver/gold and the 1980s blue athletics experiment; it does not assign modern hex values to 1888.
- **Kansas:** The existing institutional-source palette registry entry already correctly maps Crimson and Kansas Blue to the [KU Brand Center](https://brand.ku.edu/guidelines/design/color). The article credits the 1896 newspaper and historian's accounts; it does not present an athletics-board vote as proof of a campus-wide mandate.
- **Kansas State:** [Current brand color values](https://www.k-state.edu/communications-marketing/brand-style/visual-language/color/) list royal purple and white, while [university traditions](https://www.k-state.edu/about/who-we-are/traditions/) explicitly identify **royal purple as the only official school color**, with white a traditional companion. Both are represented accurately in the two swatches and explanation.
- **Iowa State:** The current university [color palette](https://marcom.iastate.edu/color-palette) supports Cardinal and Gold. The 1899 sweater history is from university library transcriptions; present-day hex codes are not retroactively assigned to historic materials.

## Historical editorial safeguards

The article body text is transcribed from the supplied research-publication briefs, retaining inline source links and the publication list. Four narrative sections and four dated milestones appear in each article. Colorado's additional inline sources were added to its article reading list so each linked claim can be traced from the published page.

The existing articles for BYU, Arizona State, Arizona, and Utah are untouched. No archival photographs, copyrighted marks, yearbook images, or social media material have been inserted; historical image licensing remains a separate editorial decision.

## Files changed

- `lib/schoolColorStories.tsx` — imports and registers the four new articles
- `lib/colorStories/{colorado,kansas,kansas-state,iowa-state}.tsx` — four new story modules
- `lib/verifiedSchoolColorPalettes.json` — adds Colorado, Kansas State, Iowa State; reuses Kansas
- `scripts/test-school-color-integrity.cjs` — updates registry count from 29 to 32
- `scripts/test-big12-batch2.cjs` — nine focused tests
- `docs/audits/CTG_BIG12_BATCH2_INTEGRATION_2026-11-28.md` — this record

## Validation and acceptance

**Completed in the isolated source copy:** 20/20 targeted Node tests passed (11 prior tests and 9 new tests). The new tests parse all four TSX story files, confirm profile teaser routes, source-verified registry values, the eight-story registry, and that every inline source link is included in the article's references. Source files passed TypeScript TSX parsing. Links and sources were compared against the provided publication briefs.

**Still required on the user's local machine before any commit or publication:**

```powershell
npm run lint
npx tsc --noEmit
npm run build
node --test scripts/test-school-color-presentation.cjs scripts/test-school-color-integrity.cjs scripts/test-big12-batch2.cjs
npm run dev
```

Visually inspect `/schools/colorado`, `/schools/kansas`, `/schools/kansas-state`, `/schools/iowa-state` and their respective `/colors` pages at desktop and phone widths. Check K-State white field border, all teasers, source labels, contrast and wordmark pennant colors. Preview copy for owner approval; these pages are not approved for production by the existence of this development package alone.

**Protected:** `AGENTS.md`, `Colors/`, `docs/research/big12-batch1/`, environment files, and all existing Git history remain untouched. No commits, pushes, merges, deployments, or database writes were performed.
