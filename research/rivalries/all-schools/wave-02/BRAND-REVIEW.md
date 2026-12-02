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

## Troy University — official digital HEX values VERIFIED

**Founder-provided official source:** [Troy University — All Ways Real. Always TROY. — Visual Brand Toolkit](https://www.troy.edu/about-us/offices-departments/office-marketing-communication/all-ways-real-always-troy.html), Color section. The values appear **inside university-hosted color swatch graphics**, rather than as readable HTML text; linked image cards were individually inspected.

| University brand color | Published HEX | Use |
|---|---|---|
| **TROY Cardinal** | **`#910039`** | CTG primary school-color bar |
| Black | `#000000` | CTG representative second color |
| Dark Cardinal | `#720724` | University-approved secondary tone, documented but not substituted for main cardinal |
| Grey | `#999999` | University brand neutral |
| Wheat | `#EFD19F` | Restricted accent; official swatch says 10% of each canvas |
| Sand | `#F1EFE3` | Warm neutral |

**Verified palette decision:** Troy `profile.first = TROY Cardinal #910039`, `profile.second = Black #000000`. Lift the `COLOR_REVIEW_HOLDS` entry for `troy` once the official values are added to the presentation registry, preserving other holds.

**Technical documentation discrepancy:** The Cardinal graphic prints HEX `#910039` alongside RGB `152 0 46` (which computes to `#98002E`). The Grey graphic prints HEX `#999999` and RGB `138 141 143` (which computes to `#8A8D8F`). These figures disagree **within the same official graphic**. For a website whose schema calls for HEX, CTG records the official **explicitly labeled HEX**, avoids silently converting the RGB fields, and preserves this discrepancy for future brand-office clarification. This is no longer an unverified/third-party shade.

**No licensing inference:** University images of swatches serve as source evidence only. Do not reproduce the proprietary official TROY logos or university photography without rights.


## Material distinctions

1. **Akron** introduced new 2025 Buchtel Blue `#070C72` and Prezi Gold `#9D9362`. Older official 2024 values `#041E42` / `#A89968` are real *historic* brand values; do not mix them up.
2. **Florida International** current digital gold `#D1A644` differs from a prior unit-level print gold `#B6862C`. Use current official digital code.
3. **Western Michigan** brand now says gold should play the dominant visual role: `#F1C500` first, brown `#532E1F` second. The other school-color bar must compute a dark foreground for readable gold.
4. **Southern Miss** official 2020 web guidelines provide *two* gold alternatives. Both are sanctioned, and selecting `#FFAB00` is a rendering decision, not proof that it is exclusive.
5. **Troy:** Official 2026 visual toolkit supplies Cardinal `#910039` and Black `#000000`; follow the labeled HEX rather than the internally inconsistent RGB captions.
6. All verified color values are documentary research. They do **not** constitute permission to reproduce school marks, photographs, apparel or protected logos.

**Card display rule:** Each side of the rivalry banner shows **only the university name**, no color-name labels. Preserve keyboard accessibility and readable foreground color on bright orange/gold. Do not edit production Supabase.
