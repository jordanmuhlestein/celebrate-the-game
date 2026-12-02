# Wave 1 — Verified Institutional Colors and Publication Decisions

**Date reviewed:** December 1, 2026. **Research-only.** The card component displays just *the two universities' names* in their own split color bands; it does **not** display color names within those bands.

## Schools already covered by CTG's institutional palette registry

Clemson, South Carolina, Florida State, Florida, Miami, Duke, Washington, Washington State and Oregon have an existing `profile.source.href` in `lib/verifiedSchoolColorPalettes.json`. Retain those verified values. Verify that a color name belongs to the university, not merely a historic uniform variant.

## Seven new verification records

| Canonical school slug | Official first color | Official second color | Institutional source | Review notes |
|---|---|---|---|---|
| `virginia` | UVA Blue `#232D4B` | UVA Orange `#E57200` | [UVA BrandDot primary colors](https://www.brand.virginia.edu/design-assets/colors) | Both principal university colors; historic athletics branding may use the inverse order |
| `virginia-tech` | Chicago Maroon `#861F41` | Burnt Orange `#E5751F` | [VT Brand Center color guide](https://brand.vt.edu/identity/color.html) | Official VT page notes that a *different* impact orange may be used for digital text, but logo/identity colors are Chicago Maroon and Burnt Orange |
| `north-carolina` | Carolina Blue `#4B9CD3` | White `#FFFFFF` | [UNC Athletics color identity overview](https://goheels.com/news/2015/4/21/210037812); [UNC Kenan-Flagler digital palette](https://www.kenan-flagler.unc.edu/wp-content/uploads/2025/02/KFBS25-005_Brand_Guide_Update_2024_FNL_Digital_revised_2.pdf) | UNC Athletics identifies primary blue/white; university business school official digital reference identifies blue hex. Navy `#13294B` is a useful support color but **not** the primary on-card band |
| `north-carolina-state` | Wolfpack Red `#CC0000` | Wolfpack White `#FFFFFF` | [NC State core brand color guide](https://brand.ncsu.edu/designing-for-nc-state/color/) | Black `#000000` also belongs to its three-color core; red must predominate |
| `cal` | Berkeley Blue `#002676` | California Gold `#FDB515` | [UC Berkeley Brand primary palette](https://brand.berkeley.edu/visual-identity/colors/) | **Important:** brand center's current university blue is `#002676`, different from the frequently reused historical `#003262`. Verify any athletics-specific exceptions before final publishing |
| `stanford` | Cardinal Red `#8C1515` | Stanford White `#FFFFFF` | [Stanford University Identity Guide primary colors](https://identity.stanford.edu/design-elements/color/primary-colors/) | Cardinal red is not to be substituted with generic scarlet; campus green belongs to other institutional design contexts |
| `oregon-state` | Beaver Orange `#D73F09` | Paddletail Black `#000000` | [Oregon State University brand colors](https://communications.oregonstate.edu/brand-guide/colors) | University specifies no derived tints/shades of its core Beaver Orange |

## Visual use

- Each rivalry card displays the source institution's verified first color and its opponent's verified first color (e.g., UVA blue against VT maroon; UNC blue against NC State red).
- **Only school names** in the banners, no color-name sublabels, no team logos.
- Use `readableTextOn` to select accessible foreground text; preserve direct opponent links and keyboard focus treatment.
- Keep the palette source URL stored alongside hex values for verifiability.
- These 7 additions do not represent licensing permission for logos or university photos. Use only simple color rectangles until rights have been secured.
- School-profile color information should not imply that the rivalry banner shows *all* institutional colors; it shows a recognizable representative color from each university.

**Editorial gate:** These seven color values are research findings, not a production database edit. Merge into a code-only branch later after design QA and owner approval.
