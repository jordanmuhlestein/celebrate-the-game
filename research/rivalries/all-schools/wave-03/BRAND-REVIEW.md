# Wave 3 — Official University Color Verification

**Checked December 1, 2026. Research only.** University colors are documentary reference, **not logo/photo licensing**. Rivalry banner continues to display only university names (never color names). Automatic accessible text contrast is required.

## Thirteen existing source-linked school palettes

Indiana, Purdue, Michigan, Michigan State, USC, UCLA, TCU, UCF, UTSA, UTEP, Nevada–Reno and UNLV all already have verified institutional sources in the main CTG palette registry. **Count: 12**, not 13. They must be preserved unchanged, not silently “updated” from third-party team-color tables.

- Indiana Crimson #990000 (IU Rivet)
- Purdue Boilermaker Gold #CFB991
- Michigan Maize #FFCB05 (its bar will require DARK text)
- Michigan State Spartan Green #18453B
- USC Cardinal #990000
- UCLA Blue #2774AE
- TCU Horned Frog Purple #4D1979
- UCF Black #000000
- UTSA Orange #F15A22
- UTEP Orange #FF8200
- Nevada Silver #D8E1E9 (requires dark text; official first palette color, while navy is representative of Wolf Pack athletic uniforms)
- UNLV Scarlet #B10202

## Seven newly verified palettes

| CTG slug | First official color | Second official color | Source | Brand distinction |
|---|---|---|---|---|
| navy | Navy Blue **#00225B** | Vegas Gold **#B5A67C** | [U.S. Naval Academy Athletic Association official style sheet](https://navysports.com/sports/2022/12/21/logos-style-sheet) | Athletics-specific digital values; do not substitute U.S. Navy service branch heraldic palette |
| smu | SMU Blue **#354CA1** | SMU Red **#CC0035** | [SMU current university color palette](https://www.smu.edu/brand/color-palette) | SMU blue is the institution's recommended primary, red secondary; **old school print guides** differ and are not authoritative current onscreen values |
| usf | USF Green **#006747** | USF Gold **#CFC493** | [University of South Florida official core colors](https://www.usf.edu/ucm/marketing/colors.aspx) | Sand and Evergreen are accessibility alternates; gold and green are institutional colors |
| texas-state | Texas State Maroon **#501214** | Dark Gold **#AC9155** | [Texas State University brand guide](https://brand.txst.edu/visual-identity/colors.html) | Other Bright Gold #D7BD8A exists; current core uses dark gold as primary gold |
| new-mexico-state | Aggie Crimson **#8C0B42** | White Sands **#FFFFFF** | [New Mexico State official brand color guide](https://brand.nmsu.edu/color/) | Don't mistake unrelated NMSU cancer center sub-brand Crimson #A90037 for institution primary |
| western-kentucky | WKU Red **#B01E24** | White **#FFFFFF** | [Western Kentucky University's website style system](https://www.wku.edu/web-cms/best-practices/colors/) | Official 2021 branding handbook also confirms #B01E24 red; older guides may list other color bridges |
| middle-tennessee-state | MTSU True Blue **#007BC3** | Midnight Murphy **#343636** | [Middle Tennessee State University's current brand page](https://www.mtsu.edu/branding/) | True Blue is dominant; dark Midnight Murphy supports readable contrast |

## Army West Point — HOLD remains

**Current institutional and athletics evidence confirms color names, not a current official digital HEX pair:** [Army Athletics 2015 brand identity](https://goarmywestpoint.com/news/2015/4/13/Army_West_Point_Athletics_Unveils_Brand_Identity) identifies **Army Black, USMA Gold, Gray and White**; its [separate 2015 athletic releases](https://goarmywestpoint.com/documents/download/2015/4/13/rebrandonesheet.pdf) identify **USMA Gold Pantone 467 C**, Process Black C and Cool Gray 5 C. The latter source is a PDF; digital HEX was not independently confirmed from a currently published academy digital guide.

- **Do NOT infer a HEX** from Pantone 467 C or from a generic U.S. Army branch brand; those may differ from Army West Point Athletics.
- Retain the existing `COLOR_REVIEW_HOLDS` entry for `army` and show neutral, clearly unverified fallback until the academy's current digital color standard is verified.
- Army–Navy short story and dates remain publishable after editorial review even if one school palette remains on hold; visually, a neutral fallback can be acceptable for a temporary proof of concept but must never be labeled an official Academy color.

## Source-review constraints

- Three separate distinctions: university institutional mark, athletics identity, historical uniform color. Prefer exact institutional primary digital values where verified, disclose athletics variation.
- Accessible contrast of at least 4.5:1 for normal school names in bars; use dark foreground on maize, gold, and silver.
- Do not introduce any approved university images, logos, or registered wordmarks without appropriate rights; HEX color use alone does not grant marks permission.
