# Celebrate The Game — School Color Source Audit and Reconciliation

> **Current status, Dec. 2, 2026:** The Nov. 28 audit below is a historical baseline and has been superseded by the 138-school release audit in [`CTG_COLOR_COVERAGE_138_RELEASE_2026-12-02.md`](./CTG_COLOR_COVERAGE_138_RELEASE_2026-12-02.md).


**Prepared:** November 28, 2026
**Base:** The user's `CTG_Source_For_ChatGPT.zip` snapshot with the separately delivered adaptive-navbar patch applied.
**Production state:** No production, Supabase or GitHub changes have been made.

## Summary

The mismatch is real and reproducible in source code. `SchoolColorsSection.tsx` on the school profile previously read Supabase `PrimaryColor`, `SecondaryColor`, and the `SchoolColors` string. The editorial article route read `displayColors` from `lib/schoolColorStories.tsx` when available. The profile/hero used the database fields; the navbar could use the editorial palette. These different inputs had no shared description of their context or provenance.

The snapshot contains **four dedicated, authored color-history stories**: BYU, Arizona State, Arizona and Utah. **It contains no complete export of the live Supabase school records.** Therefore this audit can verify those four reviewed article/profile palettes and all code paths, but it cannot certify the identity, source, or accuracy of every database record. The accompanying read-only inventory script must be run locally to enumerate all existing schools and identify differences and missing evidence.

## Audited source paths

| Display | Before update | After update | Scope |
| --- | --- | --- | --- |
| School profile `The Colors We Wear` | `schools.PrimaryColor`, `SecondaryColor`, `SchoolColors` | Reviewed, sourced per-school **profile palette**; otherwise unchanged stored values with explicit unverified status | Every school profile |
| School profile hero/stripes, identity accents, other inline school-color surfaces | Raw `PrimaryColor` / `SecondaryColor` | Same selected profile palette used by the showcase | Every school profile; layout unchanged |
| Dedicated colors-history figure | `schoolColorStories.displayColors` (Arizona/Utah) or stored values | Reviewed **story spotlight** where provided, otherwise reviewed profile palette | Four implemented stories |
| Adaptive navbar on profile and story | Used the article palette when a story provided an override | Uses the same profile palette for both routes; CTG wordmark layout unchanged | All implemented school pages |
| School directory cards | Stored database colors | **Still stored database colors** | Documented follow-up |
| Conference member school cards | Stored database colors | **Still stored database colors** | Documented follow-up |
| Experience pages | Stored database colors | **Still stored database colors** | Documented follow-up |
| Conference header colors | Separate conference fields | Unchanged (correct separate context) | Not school colors |

The directory and experience color usages were inspected but not edited because they currently use secondary colors as foreground text; migrating them without a contrast/accessibility pass might introduce new problems. The inventory documents this intentionally remaining distinction.

## Institutionally verified presentation selections

Verification based on accessible university materials, checked November 28, 2026. The source URLs, review dates, and explanatory copy are now retained in `lib/verifiedSchoolColorPalettes.json`.

| School | Profile (institutional selection) | Story (editorial selection) | Main verified source |
| --- | --- | --- | --- |
| BYU | Navy `#002E5D`; White `#FFFFFF` | Same | [BYU Marriott color palette](https://marriott.byu.edu/brand/identity/color-palette/), explicitly a BYU unit palette based on university colors; royal also appears |
| Arizona State | ASU Maroon `#8C1D40`; ASU Gold `#FFC627` | Same | [ASU brand guide](https://brandguide.asu.edu/elements-guidelines/design/color); black and white are also official primary colors |
| Arizona | Arizona Red `#AB0520`; Arizona Blue `#0C234B` | Same | [University of Arizona brand guide](https://marcom.arizona.edu/brand-guidelines/colors); historical sage green/silver not assigned guessed hex values |
| Utah | Utah Red `#BE0000`; Black `#000000` | Utah Red `#BE0000`; White `#FFFFFF` | [University of Utah IT design library](https://websites.it.utah.edu/design-library/page-elements/branding-colors.php); red is primary, black/white core institutional colors |

University of Utah's [current brand colors page](https://brand.utah.edu/branding/colors) was also identified but returned an access-restriction error to the research tool on November 28, 2026. The accessible university IT branding page supports the selected values. No claim is made that either Utah pair is the only official pair.

## Meaningful discrepancies

1. **Utah:** Supplied screenshots and developer description report `Crimson and Black` on the profile and `Utah Red and White` in the story. The profile now uses the documented term **Utah Red** with hex `#BE0000`, beside black. The story retains white and explains that it spotlights a specific university tradition. The navbar uses the profile pair on both routes to avoid switching identity mid-visit. The user's screenshot confirms the words; the exact stored red hex has **not** been independently read from the database.
2. **Arizona:** The handoff reports stored values `#CC0033` and `#003366`; the university's current primary colors are `#AB0520` and `#0C234B`. The reviewed registry overrides the **presentation only**, not the database. The live data audit will identify the actual stored differences.
3. **ASU and BYU:** Their reviewed brand palettes are now sourced in the same registry. BYU royal blue remains a separately discussed historic/secondary color; ASU black and white remain part of the larger institutional palette.
4. **Other schools:** Existing stored values were not systematically validated against external university sources. They remain labeled as record-derived, **not verified official**. This includes special cases where a school has one official color with a traditional companion (for example, Kansas State) or when current colors differ from older traditions (for example, Colorado).

## Implementation architecture

`lib/verifiedSchoolColorPalettes.json` is the **single reviewed color source** for named palettes. Each entry stores source URL, source title, review date, names, hex values and context. `lib/schoolColorPresentation.ts` resolves the reviewed **profile** and **story** selections together. Future articles no longer need to duplicate colors in `schoolColorStories.tsx`; that duplication was removed for Arizona and Utah.

An unreviewed school falls back to Supabase values using conservative parsing of the `SchoolColors` string, guarded by a hex-only validator. When a name cannot be established, the display says `Name not verified` rather than deriving a name from a hex code. A sourced, short explanatory note sits below each two-field showcase. All original typography, swatch geometry, hero stripes, article copy and the navbar's artwork are preserved.

**The primary/secondary storage field names are treated as storage column names, not an assertion of official hierarchy.** Accessible display labels use `first` and `second` instead.

## Read-only full-database inventory

The provided snapshot includes no `.env.local` or database export. From the actual project folder in VS Code, run:

```powershell
node scripts/audit-school-colors.mjs > "$HOME\Downloads\CTG_school_colors_live_audit.json"
```

The script reads the school's currently configured **public Supabase client** (`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`), requests only school name, slug, colors and current color labels, and produces a per-school JSON inventory. It performs **no inserts, updates, schema changes or other writes**, and never prints the credentials. If the local environment is unavailable, it produces the reviewed-registry inventory and explicitly marks the live audit incomplete.

Send the resulting JSON file for the next evidence pass. For each record, the audit shows the stored names/values, selected sourced profile/story colors (where reviewed), source link, role/context distinctions, exact mismatches and a status of `needs-source-research` where provenance remains unknown. This creates an honest worklist rather than manufacturing verification for all schools.

## Validation and remaining steps

- Reviewed registry validated and inventoried in offline mode.
- Pure color-selection behavior tested for BYU, ASU, Arizona, Utah, invalid colors and unknown schools (5 passing tests).
- `lib/schoolColorPresentation.ts` and `schoolColorNames.ts` passed strict isolated TypeScript type checking.
- Full app lint/build remain to be run locally: the source-code ZIP omits actual installed packages and environment values. `npm run lint` fails here because `eslint` is not present; `npm run build` fails here because `next` is not present. Neither failure comes from a diagnosed source-code error.
- After installing the patch, run `npm run lint`, `npx tsc --noEmit`, `npm run build`, `node --test scripts/test-school-color-presentation.cjs`, and check BYU/ASU/Arizona/Utah profile and story pages at 393px and desktop width.
- After the live audit, source-verify and add reviewed registry entries for other schools in editorial batches. Do not change Supabase as a shortcut.
- Review directory, conference member, and experience color cards for accessible foreground contrast before migrating them to the verified display palette.

**Do not commit, push, merge or deploy** until the owner has reviewed the new presentation and the full local checks pass.
