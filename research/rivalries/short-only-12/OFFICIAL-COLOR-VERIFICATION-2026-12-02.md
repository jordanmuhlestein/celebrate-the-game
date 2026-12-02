# Air Force and NDSU color verification — founder-provided institutional references

**Date checked:** December 2, 2026  
**Purpose:** Correct the two new school-profile and rivalry-card palettes on the staged research branch. This is a source and scope record, **not authorization to reproduce either university's logos, trademarks or photographs**.

## U.S. Air Force Academy
Official Academy brand page: https://www.usafa.edu/brand/brand-colors/

- **Academy Blue:** `#003594`; PMS 661 C, RGB 0/53/148.
- **Class Royal:** `#002554`; PMS 655 C, RGB 0/37/84.
- **Academy Grey:** `#B2B4B2`; **White:** `#FFFFFF`. Those are also Academy primary colors.
- Secondary Class Red `#A6192E` and Class Yellow `#FFC72C` are clearly labeled *secondary*, so they must not be substituted for either blue as a primary brand pair.
- The Academy distinguishes its core institutional palette from special colors used *only* in its Academy emblem. Do not treat Grotto Blue or the emblem yellow trim as equivalent to the primary brand scheme.
- The staged 2-swatch CTG profile uses **Academy Blue + Class Royal**. A possible product-design decision is to pair blue with white/gray for stronger visual contrast; do not misstate that as the official *two-color* Academy standard, since four primary colors are listed.

## North Dakota State University
Official document: https://www.ndsu.edu/sites/default/files/documents/NDSU-Brand-Basics.pdf

**August 2026 Brand Basics, PDF page 2 (page index 1), verified from its actual graphic swatches:**

- **NDSU Green:** `#00583D`; PMS 343 C; RGB 0/88/61.
- **NDSU Yellow:** `#FFC425`; PMS 123 C; RGB 255/196/37.
- They are labeled **official brand colors (primary)** and the document specifically says green and yellow should be prominent in branding.
- **Evergreen:** `#003524` belongs to the *current campaign secondary* palette; it is **not** the standard NDSU primary green. The page labels secondary and accent hues separately and discourages replacing primary colors with current campaign colors.
- The staged CTG profile correctly uses **NDSU Green + NDSU Yellow**.

## Production constraints and review

1. These verified sources and codes have been added to `lib/verifiedSchoolColorPalettes.json` **only on the deployment-suppressed research branch** `research/ctg-rivalries-full-articles-12-2026-12-02`.
2. The existing 138-school integration PR #34 currently displays neutral colors for some recently added schools; **it is not automatically updated** by this research branch.
3. For text, use sufficient WCAG contrast. On the green block, white is legible; on yellow, dark green/black is the preferable foreground. Air Force's two dark blues require light foregrounds.
4. University colors and color codes can be represented in original CTG typography; do not use logos, photos or other protected designs without permission and appropriate licenses.
5. Re-run TypeScript, fixture and mobile contrast checks when these palettes are later included in a separately approved release.
