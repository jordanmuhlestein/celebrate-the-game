# CTG — School-Color Integrity Correction: Implementation Handoff

**Prepared:** November 28, 2026. **Target:** local development branch `design/ctg-school-profiles`; never production without review.

## Scope and results

- The read-only inventory contains **138 school records**.
- **29** school palettes now have institution-controlled, source-linked presentation selections (the original BYU, Arizona State, Arizona and Utah plus **25 newly verified** selections).
- **20 of the 23** obvious mislabeled/reversed numeric pairs have a confirmed corrected visual presentation. The remaining **three** (Army, Troy and Tulsa) have on-screen color fields withheld until their current digital codes and contexts can be certified; these are not silently reversed.
- All **five** records with ambiguous one-color or three-/four-color naming now have a clearly identified two-swatch *selection* (Rutgers, Syracuse, Maryland, Miami and South Alabama), not a claim that the school officially has exactly two colors.
- **106** other records still rely on unverified stored values. This is a research queue, not evidence that all 106 are incorrect.
- No Supabase mutation, university mark licensing, route renaming, article rewriting, Git commit or deployment is included.

## Verified contemporary selections added

| School slug | First color | Second color | Context | Reference |
|---|---|---|---|---|
| `appalachian-state` | Black `#010101` | App State Gold `#FFCC00` | University primary brand palette | [University source](https://uc.appstate.edu/brand-identity-guide/identity-guide/colors) |
| `kennesaw-state` | Black `#0B1315` | KSU Gold `#FDBB30` | Athletics primary identity colors | [University source](https://www.kennesaw.edu/stratcomm/branding/docs/athletics-style-guide.pdf) |
| `liberty` | Liberty Red `#B72025` | Liberty Navy `#0A254E` | 2024 university brand primary colors | [University source](https://www.liberty.edu/marketing/wp-content/uploads/sites/114/LUBrandGuide_2024_DigitalVersion.pdf) |
| `louisiana-tech` | Tech Red `#CB333B` | Tech Blue `#003087` | University institutional primary colors | [University source](https://brand.latech.edu/identity-standards/university-colors/) |
| `florida` | Core Orange `#FA4616` | Core Blue `#0021A5` | University institutional core colors | [University source](https://brandcenter.ufl.edu/colors/) |
| `illinois` | Illini Orange `#FF5F05` | Illini Blue `#13294B` | University institutional primary colors | [University source](https://brand.illinois.edu/visual-identity/color) |
| `kansas` | Crimson `#E8000D` | Kansas Blue `#0051BA` | University institutional primary colors | [University source](https://brand.ku.edu/guidelines/design/color) |
| `michigan` | Michigan Maize `#FFCB05` | Michigan Blue `#00274C` | University signature colors | [University source](https://brand.umich.edu/wp-content/uploads/2020/03/190149-U-MStyleGuide-022820.pdf) |
| `nevada-reno` | Nevada Silver `#D8E1E9` | Nevada Blue `#143460` | Current university institutional palette | [University source](https://www.unr.edu/marketing-communications/brand/visual-identity/color-system) |
| `utep` | UTEP Orange `#FF8200` | UTEP Blue `#041E42` | University institutional orange/blue colors | [University source](https://www.utep.edu/eoaa/digital-accessibility/accessibility-essentials/) |
| `utsa` | UT San Antonio Orange `#F15A22` | Midnight `#032044` | Current UT San Antonio institutional colors | [University source](https://www.utsa.edu/marcomstudio/resources/style-guides/brand-guidelines/color.html) |
| `georgia-southern` | GS Navy `#001344` | White `#FFFFFF` | University core web brand colors | [University source](https://www.georgiasouthern.edu/offices/communications-marketing/guidelines-resources/acceptable-color-usage) |
| `ohio` | Cutler Green `#00694E` | Cupola White `#FFFFFF` | University primary green/white selection | [University source](https://www.ohio.edu/brand/visual-identity/colors) |
| `tulane` | Athletics Green `#006747` | Athletics Blue `#418FDE` | 2023 Tulane Athletics green/blue palette | [University source](https://tulanegreenwave.com/sports/2017/8/25/branding-style-guide) |
| `louisiana` | Vermilion Red `#CE181E` | White `#FFFFFF` | University official school colors | [University source](https://ocm.louisiana.edu/sites/communicationsandmarketing/files/University-of-Louisiana-Lafayette-Brand-Guide.pdf) |
| `nevada---las-vegas` | UNLV Scarlet `#B10202` | UNLV Gray `#666666` | Current university screen color specifications | [University source](https://www.unlv.edu/brand/colors) |
| `new-mexico` | Cherry `#BA0C2F` | Silver `#A7A8AA` | University primary traditional identity colors | [University source](https://brand.unm.edu/brand-style/color-palette/index.html) |
| `charlotte` | Charlotte Green `#005035` | Quartz White `#FFFFFF` | University school colors: green and white | [University source](https://brand.charlotte.edu/visual-identity/color-palette/) |
| `utah-state` | Aggie Blue `#0F2439` | Fighting White `#FFFFFF` | Utah State Athletics brand primary colors | [University source](https://webdev.usu.edu/licensing/pdf/athletics_vip.pdf) |
| `washington-state` | Crimson `#A60F2D` | Gray `#4D4D4D` | University current core crimson/gray colors | [University source](https://brand.wsu.edu/colors/) |
| `rutgers` | Rutgers Red `#CC0033` | White `#FFFFFF` | Selected university primary visual colors; scarlet is school color | [University source](https://communications.rutgers.edu/sites/default/files/rutgers_visual_identity_system_user_guide.pdf) |
| `syracuse` | Syracuse Orange `#F76900` | Syracuse Blue `#000E54` | University design identity: orange and supporting blue | [University source](https://answers.atlassian.syr.edu/wiki/spaces/SOE/pages/149782933/Quick%2BGuide%2B-%2BSOE%2BLogos%2Band%2BBranded%2BMaterials) |
| `maryland` | Maryland Red `#E21833` | Maryland Gold `#FFD200` | Two of four official university primary colors | [University source](https://brand.umd.edu/visual-identity/colors) |
| `miami` | Miami Orange `#F47321` | Miami Green `#005030` | University principal identity colors | [University source](https://ucomm.miami.edu/_assets/pdf/tools-and-resources/UMiami_IDguide_March_2015.pdf) |
| `south-alabama` | USA Red `#BF0D3E` | USA Blue `#00205B` | Two of three university primary school colors | [University source](https://els-bib.southalabama.edu/departments/publicrelations/brand/) |

Historical shades are *not* asserted to have exact modern hex values.

## Deliberate university-specific distinctions

- **Utah:** retains profile *Utah Red + Black* and story *Utah Red + White*, each with explicit meaning. Our original registry remains unmodified for Utah.
- **Kansas State:** not altered in this batch. It needs a future reviewed selection that explicitly respects royal purple as its sole official school color, white being a companion.
- **Charlotte:** *green and white* are its school colors; current university *design* uses green and Niner Gold. Our profile selects green and white and states that distinction.
- **Tulane:** current athletics green/blue have verified 2023 values; the later university-wide identity emphasizes green/white. Our profile labels its specific athletics context and avoids claiming the values are historical Olive and Blue shades.
- **UT San Antonio:** the present institutional brand uses Orange/Midnight; older Athletics navy values are not falsely presented as identical.
- **UNLV:** uses the university's **digital screen** specifications, not the different print formulas.
- **Maryland and South Alabama:** the pair on the screen is an expressly selected subset of four and three official colors, respectively.
- **Rutgers and Syracuse:** the second field is part of the institution's *design* palette; the unique traditional school color is not redefined.
- **Liberty:** the 2024 guide updates Liberty Red to `#B72025`; the old candidate `#B72D25` is not used.

## Three unresolved high-priority records, swatches withheld

| School | Audit issue | Next verification |
|---|---|---|
| Army (`army`) | Stored Black named `#D4BF91` and Gold named `#000000` | Obtain **current approved digital hex** for USMA Gold and Army Black from brand or athletic licensing. The university has published Pantone specifications, but guessing a matching hex is not justified. |
| Troy (`troy`) | Stored Black names `#FFFFFF` while cardinal color may reflect an older formula | Obtain actual digital hexadecimal color values from the current university brand toolkit or official source asset. |
| Tulsa (`tulsa`) | Stored Gold names `#002D72` and Blue names `#C69214` | Examine 2026 Tulsa Athletics style guide for current primary color names and digital codes; 2021 statements confirm blue/old-gold context but not exact 2026 values. |

For these three, the website displays a temporary **school-color verification pending** message rather than representing numeric values under the wrong names. The School directory cards will temporarily carry neutral CTG colors for them.

## Changed presentation paths

1. `lib/verifiedSchoolColorPalettes.json`: 25 new sourced contemporary palette selections.
2. `lib/schoolColorPresentation.ts`: explicit safety hold on the three unresolved imports, with no invented swatches.
3. `lib/schoolCardTheme.ts`: shared profile-palette resolver plus WCAG contrast-aware foreground. The second verified color remains a thin card accent, rather than being forced into potentially unreadable text.
4. `app/schools/SchoolsDirectory.tsx` and `app/schools/page.tsx`: school directory members resolve through the same profile selection.
5. `app/conferences/[slug]/page.tsx`: conference member schools resolve through the same profile selection. Conference identity itself remains unchanged.
6. `app/experiences/[slug]/page.tsx`: experience page school-color surfaces resolve through the same profile selection and readable text.
7. `app/schools/[slug]/page.tsx`: decorative school-color hero continues to show reviewed colors; colored subheadings use a readable foreground rather than blindly using the other color as text.
8. `app/schools/[slug]/SchoolColorsSection.tsx`: a withheld, known-invalid record shows the review-pending explanation instead of two misleading swatches.
9. `scripts/audit-school-colors.mjs`: read-only reports now describe the expanded verified registry and the aligned listing surfaces.
10. `scripts/report-color-coverage.mjs`: read-only report comparing the saved 138-school JSON inventory against the revised registry.
11. `scripts/test-school-color-integrity.cjs`: 6 targeted automated checks; the 5 pre-existing color tests still run separately.

**Not touched:** global navigation, wordmark SVG, profile/stripe layout, history-article prose, feedback button, `AGENTS.md`, Supabase/database schema, `package.json`, dependency versions, or environment files.

## Validation to repeat locally after installation

```powershell
npm run lint
npx tsc --noEmit
npm run build
node --test scripts/test-school-color-presentation.cjs scripts/test-school-color-integrity.cjs
node scripts/report-color-coverage.mjs "$HOME\Downloads\CTG_school_colors_live_audit.json" > "$HOME\Downloads\CTG_color_coverage_after_update.json"
```

The two school-color test suites pass in the prepared working copy. A strict standalone `tsc` check for the color resolver, name parser, and card theme also passed. Full Next.js lint/build needs your local dependencies; an offline package install in this environment failed because one dependency tarball was not cached.

Source date reflects the date checked for current web references. A dated historical/athletics brand guide may not represent a newer unseen revision; that distinction is recorded in its selection context.
