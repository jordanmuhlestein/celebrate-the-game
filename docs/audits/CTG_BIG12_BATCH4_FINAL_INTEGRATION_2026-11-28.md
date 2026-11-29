# Celebrate The Game — Big 12 Batch 4 Final Integration

**Prepared:** November 28, 2026
**Checkpoint in local Git history:** `ef7e237` on `design/ctg-school-profiles`
**Source baseline:** The locally installed Batch 3 files, reconstructed from the verified Batch 3 delivery payload.
**Status:** Local implementation complete; final visual, editorial, and Next.js build review pending.

## What has been added

Four school-color histories complete CTG's initial set of 16 Big 12 articles:

| School / route | Article | Featured *current* university web palette | Official source |
|---|---|---|---|
| Oklahoma State / `/schools/oklahoma-state/colors` | *How Stillwater Turns Orange* | Orange `#FE5C00`, Black `#000000` | [OSU brand color guide](https://brand.okstate.edu/branding-guidelines/colors) |
| Cincinnati / `/schools/cincinnati/colors` | *Cincinnati’s Red and Black, From Flags to Kilts* | UC Red `#E00122`, UC Black `#000000` | [UC institutional color guide](https://www.uc.edu/about/marketing-communications/brand-guide/visual-identity/color.html) |
| UCF / `/schools/ucf/colors` | *The Winged Horse and the Orange Astronaut* | Black `#000000`, Bold Gold `#EDB80D` | [UCF Visual Expression](https://www.ucf.edu/brand/visual-expression/) |
| West Virginia / `/schools/west-virginia/colors` | *How West Virginia’s Colors Traveled From Campus to the Capitol* | Web-optimized Gold `#EEAA00`, Blue `#002855` | [WVU Visual Identity](https://scm.wvu.edu/brand/visual-identity/) |

The stories use their respective 2026 final publication briefs as the editorial source; all article paragraphs and linked citations were preserved. Each page includes a profile teaser, a four-event timeline, contextual color explanation and source list. All inline URLs are present in the related source list; the articles do not import copyrighted external imagery, trademarks or archived scans.

## Historical and color-context limits

- **Oklahoma State:** University sources attribute orange/black to the late 1890s and describe a Princeton connection, but the original adoption day is unverified. The OSU guide supplies web Orange `#FE5C00`, while a published RGB row corresponds to a different hue. Use the explicit HEX specified for web rather than calculating a color from its RGB row.
- **Cincinnati:** The university's 1892 student decision used the names *scarlet and black*. Today it identifies **UC Red** and **UC Black**, not the separate **Bearcats Black** (`#333333`) used in the extended/text palette. Its registered tartan's reproduction rights remain a separate question; no tartan art was embedded.
- **UCF:** The university's new central 2026 **Bold Gold** `#EDB80D` should not be confused with earlier Bright Gold, Knights Gold in certain athletics materials, or Canaveral Blue in Space Game uniforms. The article distinguishes the Pegasus seal and the Citronaut and avoids unsupported precision for the beginnings of Spirit Splash.
- **West Virginia:** The *traditional* phrase "old gold and blue" is distinguished from the named modern primary web colors and from the secondary swatch "Old Gold." WVU's central guide publishes web Gold `#EEAA00` and Blue `#002855`, whereas a different trademark/athletics context has used `#EAAA00` for gold. Contemporary web colors are not asserted to be historically exact. Accounts differ about which day in March 1963 the state adopted its colors; the article uses the month. A later school account dates student adoption to 1890, but no primary adoption record has been found.

## Code scope

New article modules: `lib/colorStories/oklahoma-state.tsx`, `lib/colorStories/cincinnati.tsx`, `lib/colorStories/ucf.tsx`, `lib/colorStories/west-virginia.tsx`.

Updated existing files: `lib/schoolColorStories.tsx`, `lib/verifiedSchoolColorPalettes.json` and three previous test files so their old registry-size checks remain valid as coverage grows.

New tests: `scripts/test-big12-batch4.cjs`; this report is the remaining new file.

No other story bodies, page layouts, headers, navigation, database tables, packages, environments or Next.js configuration were modified. No file was committed or pushed.

## Checks performed in the isolated working copy

- **38/38 Node tests passed** across the existing presentation, integrity and Batch 2/3 suites plus new Batch 4 tests.
- TypeScript story modules and the registry passed an isolated strict type-check using minimal React type stubs.
- Four source briefs were compared paragraph-for-paragraph with the converted source content.
- All inline citation links were checked against the relevant further-reading lists, and no third-party images were embedded.
- Git-style whitespace check and ZIP/payload manifest SHA-256 verification are performed during packaging.

**Not yet verified:** Full project `npm run lint`, `npx tsc --noEmit`, and `npm run build` in the actual local Next.js environment; desktop/mobile browser review; final owner editorial approval. These checks remain required before a local commit or deployment.

## Remaining editorial/art requests

The final research dossier identifies archival objects and rights issues still worth pursuing. In particular: obtain the 1908 *Orange and Black* masthead original; Cincinnati's 1892 decision records and tartan licensing permission; UCF's original 1968 seal/handbook documents; and WVU's historic adoption records and legislative journal. Text-first publication can be reviewed separately from image licensing.
