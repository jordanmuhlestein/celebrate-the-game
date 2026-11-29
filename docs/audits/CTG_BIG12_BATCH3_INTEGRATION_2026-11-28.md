# Celebrate The Game — Big 12 color-history integration, Batch 3

**Baseline:** local development commit `ef7e237`, branch `design/ctg-school-profiles`.
**Date:** November 28, 2026.
**Status:** code prepared for local installation, visual review, and owner editorial approval; not committed, pushed, merged or deployed.

## Scope

Baylor, Texas Christian University, Texas Tech and Houston use the existing `/schools/[slug]/colors` route, school-profile teaser and CTG wordmark/color-presentation logic. The editorial narratives are transcribed from the four research-reviewed publication briefs supplied in `CTG_Big12_Color_History_Batch_3.zip` (research snapshot November 28, 2026), retaining the full prose and inline external citations. Source-list omissions in the briefs have been filled using the corresponding cited links, without adding unverified claims. Introductory paragraphs receive short editorial section titles to fit the existing story renderer.

| Slug | Article | Institutional display pair | Source-list links |
| --- | --- | --- | --- |
| `baylor` | When Baylor’s Gold Became a Wave | Baylor Green `#154734`; University Gold `#FFB81C` | 9 |
| `tcu` | The Purple and White TCU Carried to Fort Worth | Horned Frog Purple `#4D1979`; Horned Frog White `#FFFFFF` | 9 |
| `texas-tech` | How Texas Tech Dressed Lubbock in Scarlet | Scarlet `#E90802`; Black `#000000` | 12 |
| `houston` | The Red Houston Wears on Fridays | Red `#C8102E`; White `#FFFFFF` | 13 |

These are **modern, documented digital color values**, not measurements of historical textiles, uniforms, print inks or architectural lighting. Their labels and context remain in the single registry `lib/verifiedSchoolColorPalettes.json` (now 36 reviewed school profiles). Article bodies are separately registered in `lib/schoolColorStories.tsx`. The eight previously implemented stories and the original color/showcase UI remain unchanged.

## Contextual and historical qualifications preserved

- **Baylor:** The 1897 train-and-dandelion story comes from a participant's later recollection. The 1928 *Lariat* use of “Golden Wave” predates the band's 1929 trip as remembered in a later band history. Current University Gold is not presented as an exact 1897 or 1928 pigment.
- **TCU:** University accounts differ between **1896** and **1897** for the adoption of purple and white, and describe different symbolic meanings. The prose preserves both accounts. Purple is given emphasis in the official guide even though CTG's two-field display uses equal widths. Early blue football uniforms and a later red athletics accent are not reclassified as school colors.
- **Texas Tech:** Letter sweaters appeared in **January 1926**, before the formal **March 1926** student adoption. The institutional web Scarlet `#E90802` differs from the athletics identity's 2026 Raider Red `#C30020`. The story does not assign either digital code to a historical sweater.
- **Houston:** The **1938** color-adoption timing comes from later university histories. A **1941** hockey photograph is not misdated to the school's earlier 1935 sweater account. Houston Blue is identified as a city-inspired 2024 athletics treatment, not substituted for institutional Red and White.

## Sources behind the current display selections

- [Baylor University — Official Brand Colors](https://brand.web.baylor.edu/brand-standards/official-brand-colors)
- [TCU — Brand Central Paint Box](https://brand.tcu.edu/paint-box/)
- [Texas Tech University — Visual Identity](https://www.ttu.edu/brand/visual-identity/)
- [University of Houston — Brand Style Guide](https://www.uh.edu/brand/brand-identity/style-guide/)

Each full article includes its own source list; the historical dossier and editorial report document uncertainties and unverified primary materials. Reproduction of university logos, archival photos, newspapers and uniforms is **not** included, pending rights review.

## Files added or modified

**Added:** `lib/colorStories/{baylor,tcu,texas-tech,houston}.tsx`, `scripts/test-big12-batch3.cjs`, this audit.

**Updated:** `lib/schoolColorStories.tsx`, `lib/verifiedSchoolColorPalettes.json`, `scripts/test-big12-batch2.cjs` and `scripts/test-school-color-integrity.cjs` (the last two only update the expected reviewed-registry count from 32 to 36).

No other application components, CSS, design tokens, `AGENTS.md`, environment files, packages or database objects were changed. The untracked `Colors/` and `docs/research/big12-batch1/` folders remain outside the package.

## Verification

- 29/29 isolated Node tests pass: 20 inherited tests plus nine Batch 3 tests.
- All 40 original publication-brief narrative paragraphs were compared with the generated TSX paragraphs and are text-identical after Markdown links are rendered as labels (Baylor 10, TCU 11, Texas Tech 11, Houston 10).
- Every linked narrative citation appears in its page's source list; no third-party image is embedded.
- Strict TypeScript check of the story registry and all imported story modules passed using minimal React type declarations in an isolated test environment.
- **Full Next.js lint, TypeScript and production build must still run in your local project.** Dependencies were not installed in the isolated packaging environment, so the successful isolated checks are not represented as a passing Next.js build.

## Local review gate

After running the installer and the four validation commands in `README_FIRST.md`, visually inspect desktop and mobile views of the new articles and school-profile teasers. Verify source links and approve editorial wording before staging or committing the ten files. Do not push, merge or deploy without explicit approval.
