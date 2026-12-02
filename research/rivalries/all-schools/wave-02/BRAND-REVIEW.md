# Wave 2 — Institutional School Color Review

**Reviewed:** December 1, 2026. Research-stage verification, not a production Supabase update.

## Already reviewed palettes
The current CTG institutional palette registry includes **Ohio University, Appalachian State, Georgia Southern, South Alabama, Tulane and Houston** with official institutional source URLs. Preserve these six unchanged, not overwrite them with guessed athletic-uniform alternatives.

## Thirteen new directly source-supported university palettes

| CTG slug | Representative first color | Second color | Official source | Editorial note |
|---|---|---|---|---|
| `bowling-green` | BGSU Orange `#FD5000` | BGSU Brown `#4F2C1D` | [Institutional brand](https://www.bgsu.edu/content/bgsu/en/policies/marketing-brand-strategy/3341-10-4.html) | University 2023 policy, primary orange, secondary brown; school explicitly prefers black text on orange where contrast needs help |
| `toledo` | Midnight Blue `#003E7E` | Gold `#FFD200` | [Institutional brand](https://www.utoledo.edu/offices/marketing/toolkit/) | Current university online brand toolkit; core midnight blue and gold |
| `akron` | Buchtel Blue `#070C72` | Prezi Gold `#9D9362` | [Institutional brand](https://www.uakron.edu/im/resources/brand/yes/UA-Brand-Colors-and-Fonts-2025.pdf) | New 2025 university brand replaces older often-circulated Akron Blue #041E42 / Gold #A89968. Distinguish athletics uniform color context; don't silently use obsolete hex |
| `kent-state` | Kent State Blue `#003976` | Kent State Gold `#EFAB00` | [Institutional brand](https://www.kent.edu/brand/swatches) | Kent brand official swatches |
| `miami-(ohio)` | Miami Red `#C41230` | White `#FFFFFF` | [Institutional brand](https://miamioh.edu/brand/style/) | Miami Ohio institutional 2025 brand; do not confuse with University of Miami orange/green |
| `central-michigan` | CMU Maroon `#6A0032` | CMU Gold `#FFC82E` | [Institutional brand](https://www.cmich.edu/offices-departments/university-communications/brand-guidelines/visual-language/color-palette) | CMU current brand primary pair |
| `western-michigan` | WMU Gold `#F1C500` | WMU Brown `#532E1F` | [Institutional brand](https://wmich.edu/marcom/creative/visual-identity/color-guide) | Current WMU brand deliberately prioritizes gold, brown secondary; older graphics may foreground brown |
| `ball-state` | Cardinal Red `#BA0C2F` | White `#FFFFFF` | [Institutional brand](https://www.bsu.edu/about/administrativeoffices/marketing-communications/brand-resources/colors) | Ball State primary colors; do not substitute scarlet or generic cardinal |
| `northern-illinois` | NIU Red `#C8102E` | Black `#000000` | [Institutional brand](https://www.niu.edu/communication-standards/visual/colors.shtml) | NIU institutional branding, red and black, gray as accent |
| `florida-atlantic` | FAU Blue `#003366` | FAU Red `#CC0000` | [Institutional brand](https://www.fau.edu/styleguide/colors/) | FAU primary digital palette, with no silver as primary |
| `florida-international` | FIU Blue `#081E3F` | FIU Gold `#D1A644` | [Institutional brand](https://brand.fiu.edu/visual-styles/colors/) | Current FIU digital brand guide; older FIU units may use a different print gold #B6862C, use digital values on website |
| `southern-mississippi` | Southern Miss Black `#000000` | Southern Miss Gold `#FFAB00` | [Institutional brand](https://www.usm.edu/university-communications/files/usm_graphic_standards_september2020.pdf) | Institutional 2020 guide lists two permitted web golds #FFAB00 and #FFD046; choose #FFAB00 as one sanctioned option, document alternative |
| `rice` | Rice University Blue `#00205B` | Rice University Gray `#7C7E7F` | [Institutional brand](https://brand.rice.edu/colors) | University says school colors were chosen 1912 by founding president Lovett; official web color codes |

## Troy University — verification hold

Troy's official [university help-desk policy](https://helpdesk.troy.edu/TDClient/1924/Portal/KB/Article/44755/What-are-your-school-colors) specifies **Cardinal, Silver and Black**, confirmed by the [NCAA university profile](https://www.ncaa.com/schools/troy). Its own historical athletics records give Cardinal **PMS 202** (e.g. 2024 sports quick facts), but we could not locate an accessible *unambiguous university-hosted current digital HEX specification*. Online third-party color aggregators give significantly different cardinal HEX values (`#8B2232`, `#862633`, `#6D0017`). None should be silently declared verified.

**Action:** Hold Troy's custom palette pending an official current school publication or direct brand-guideline confirmation. The staging component can display a neutral heritage fallback with its existing verification notice; do not label that fallback an official cardinal value. There is no need to invent a color to make the page appear complete.

## Material distinctions

1. **Akron** introduced new 2025 Buchtel Blue `#070C72` and Prezi Gold `#9D9362`. Older official 2024 values `#041E42` / `#A89968` are real *historic* brand values; do not mix them up.
2. **Florida International** current digital gold `#D1A644` differs from a prior unit-level print gold `#B6862C`. Use current official digital code.
3. **Western Michigan** brand now says gold should play the dominant visual role: `#F1C500` first, brown `#532E1F` second. The other school-color bar must compute a dark foreground for readable gold.
4. **Southern Miss** official 2020 web guidelines provide *two* gold alternatives. Both are sanctioned, and selecting `#FFAB00` is a rendering decision, not proof that it is exclusive.
5. **Troy** institutional colors verified as names only, exact HEX remains unresolved and requires human/official-source confirmation.
6. All verified color values are documentary research. They do **not** constitute permission to reproduce school marks, photographs, apparel or protected logos.

**Card display rule:** Each side of the rivalry banner shows **only the university name**, no color-name labels. Preserve keyboard accessibility and readable foreground color on bright orange/gold. Do not edit production Supabase.
