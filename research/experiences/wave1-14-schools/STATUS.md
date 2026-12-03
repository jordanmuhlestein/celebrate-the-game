# Experiences Wave 1: 14-School Status

This index tracks the private research and fixture-only review work on
`work/ctg-experiences-wave1-14-schools-2026-12-02`. The branch was created from
`origin/main` at `bedd15c20515241660dff86c9b43d7ce884afea1`.

## Scope and guardrails

- Prepare three researched, publication-candidate stories per school: 42 total.
- The 11 schools without existing Experience rows need 33 proposed records.
- BYU, Auburn, and Colorado each have six existing rows; select and upgrade three
  existing records per school without deleting or changing the production data.
- BYU's existing photo pilot and approved image sequence remain untouched.
- New stories are fixture-only, photo-free drafts; no new images, database writes,
  schema changes, merge, or deployment.
- Every school package must distinguish supported facts from unverified claims,
  retain source URLs and access dates, and flag rights, safety, and attribution
  review rather than implying approval.

## Progress

| School | School ID | Existing Experience rows | Candidate package | Research | Drafts | Fixture review |
|---|---:|---:|---|---|---:|---|
| South Carolina | 61 | 0 | `south-carolina/` | Research complete; author self-review only | 3/3 first drafts | Fixture preview and regression checks passed |
| Tennessee | 62 | 0 | `tennessee/` | Source review complete; author self-review only | 3/3 first drafts | Fixture preview and regression checks passed |
| Texas | 63 | 0 | `texas/` | Source review complete; author self-review only; archival follow-up remains | 3/3 first drafts | Offline fixture regression passed |
| Vanderbilt | 65 | 0 | `vanderbilt/` | Direct source review complete; official Athletics sources only; author self-review only | 3/3 first drafts | Offline fixture regression passed |
| Penn State | 27 | 0 | `penn-state/` | 3/3 source packages preserved; 3 further editorial revisions committed; final independent clearance pending | 3/3 + revised drafts | Pending |
| Iowa | 18 | 0 | `iowa/` | Kinnick Wave preserved and preliminarily reviewed; Swarm and Hawkeye Marching Band original drafts added | 3/3 research drafts | Pending |
| Wisconsin | 32 | 0 | `wisconsin/` | 3 original drafts with working source ledgers and audit queues; final verification pending | 3/3 research drafts | Pending |
| Clemson | 2 | 0 | `clemson/` | 3 original drafts with working source ledgers and audit queues; final verification pending | 3/3 research drafts | Pending |
| Virginia Tech | 14 | 0 | `virginia-tech/` | 3 original drafts with working source ledgers and audit queues; final verification pending | 3/3 research drafts | Pending |
| Boise State | 111 | 0 | `boise-state/` | 3 original drafts with working source ledgers and audit queues; final verification pending | 3/3 research drafts | Pending |
| Appalachian State | 122 | 0 | `appalachian-state/` | 3 original drafts with working source ledgers and audit queues; final verification pending | 3/3 research drafts | Pending |
| BYU | 37 | 6 | `byu/` | Inventory complete; source review pending | 0/3 | Pending |
| Auburn | 52 | 6 | `auburn/` | Inventory complete; source review pending | 0/3 | Pending |
| Colorado | 39 | 6 | `colorado/` | Inventory complete; source review pending | 0/3 | Pending |

Research status reflects direct source inspection and claim-level review by the
authoring assistant; no independent factual reviewer was available. Drafts are
not counted until a complete article and claim-level citations are checked in.

## Checkpoints

1. **Inventory and isolation** - complete. Read-only data audit complete;
   exact-branch Vercel automatic-deployment suppression remains intact.
2. **SEC research packages** - first-draft checkpoint complete for South
   Carolina, Tennessee, Texas and Vanderbilt: 12 total stories. Source and
   archival follow-up remains documented in each school's package; no
   independent reviewer was available.
3. **Fixture-only implementation** - complete for the SEC checkpoint. All four
   schools have offline fixture records and fixture-gated article data; the
   existing BYU image experience remains unchanged.
4. **Validation and review PR** - local validation complete. Commit and push only
   after confirming the existing branch remains a safe fast-forward; any review
   PR remains a draft and unmerged.

## SEC checkpoint validation

- Offline preview regression: 11/11 tests passed, including three photo-free,
  unique, fixture-gated story routes for each SEC school.
- Targeted ESLint, `npx tsc --noEmit`, fixture-configured production build, and
  `git diff --check` passed. The build used sanitized environment variables and
  the read-only fixture client; no database credentials were used.
- Local mobile browser review: all 12 SEC story routes rendered at 375px without
  horizontal overflow or missing Experience records. Vanderbilt was also
  inspected at desktop width.
- BYU's existing Cougar Walk and CougarTail pages rendered; gallery next and
  full-screen controls worked. All 20 existing BYU WebP and thumbnail assets
  remain present.
- The development browser reported React's dev-only `eval()` diagnostic under
  the strict preview CSP; page content and gallery controls worked. No CSP
  relaxation was made.
- The pilot branch's `vercel.json` suppression remains present. No production
  database writes, deployment, merge, or publication occurred.

## Current blockers and review gates

- No content is cleared for publication. Founder/editorial review and any
  applicable image rights/attribution approval remain separate gates.
- Candidate stories with unverified times, access policies, event operations, or
  disputed history must remain qualified or be excluded.
- No privileged production database credential was used. The public client key
  was used only for GET inventory reads; no writes or migrations were attempted.

## Desktop Copilot handoff — December 3, 2026

- Founder supplied a Penn State research manuscript containing three complete article drafts (White Out, Blue Band/Floating Lions, Nittany Lion Shrine). The manuscript is **not yet checked into GitHub**, so the counted repository drafts remain **0/3**. Do not mistake its availability in chat for durable repository storage.
- Initial independent fact/editorial review is saved at [Penn State initial review](penn-state/INDEPENDENT_INITIAL_REVIEW_2026-12-03.md). Outcome: **revise and retain all three**; the White Out 2004 Iowa reference needs correction and exact claim-level source ledgers are missing.
- Next desktop Copilot task: revise the Penn State research package and export separate, downloadable Markdown files, then complete Iowa research. ChatGPT to review these before branch integration. No production modification or new images authorized.

### White Out archival checkpoint (December 3, 2026)

- Preserved **five verbatim desktop Copilot White Out documents** in `penn-state/WHITE_OUT_*.md`: publication candidate, dossier, source ledger, self-review, and author-prepared audit queue.
- Added `penn-state/WHITE_OUT_INDEPENDENT_REVIEW_2026-12-03.md`: core dates, results and attendance verified against official Penn State historical notes; bounded review requests editorial/source refinements and notes a separate, unofficial 2004 Iowa effort mentioned in secondary reporting.
- White Out currently **1/3 Penn State research packages checked into GitHub**; remaining Blue Band and Nittany Lion Shrine are only present in external desktop Copilot drafts, not committed. None is approved for publication or released to Supabase.

### Blue Band archival checkpoint (December 3, 2026)

- Preserved the desktop Copilot Blue Band and Floating Lions publication candidate, research dossier, source ledger, self-review and author audit queue in `penn-state/BLUE_BAND_*.md`.
- Added `penn-state/BLUE_BAND_INDEPENDENT_REVIEW_2026-12-03.md`. Core chronology and named people verified against Penn State institutional history and Centre County secondary reporting; editorial enhancement via a documented 2026 multigenerational band-family story recommended. No release authorization.
- Penn State now has **2/3** of its desired Experience research packages committed to the branch; the Nittany Lion Shrine package is next.

### Penn State research checkpoint complete (December 3, 2026)

- Archived third five-file dossier, `penn-state/LION_SHRINE_*.md`, and a separate bounded review at `penn-state/LION_SHRINE_INDEPENDENT_REVIEW_2026-12-03.md`.
- All three Penn State story packages (White Out, Blue Band/Floating Lions, Nittany Lion Shrine) are now durably committed, **3/3 research packages completed**, but **0/3 independently cleared for publication**. No fixture or production record added for Penn State yet.
- Shrine review found duplicated source links in the ledger; refine 1904 Princeton conception vs. 1907 *The Lemon* printed advocacy; confirm spelling variance for Warneke assistant. Final polishing/auditing remains open across Penn State.
- Next desktop Copilot research: **Iowa**, one Experience at a time, starting with the Kinnick Wave. Do not merge/deploy/modify database or obtain new photographs.

### Kinnick Wave archive (December 3, 2026)

- Archived five unmodified desktop Copilot documents as `iowa/KINNICK_WAVE_*.md`, including the publication candidate, research dossier, ledger, self-review, and audit queue.
- This is **1/3 Iowa research packages saved**, **0/3 independently cleared**. Remaining Iowa leads include football entrance/Swarm and Hawkeye Marching Band. No fixture, production database record, or publication change occurred.

## Batch B checkpoint — December 3, 2026

**Research manuscript milestone achieved for all seven selected schools** (Penn State revisions plus Iowa, Wisconsin, Clemson, Virginia Tech, Boise State and Appalachian State).

- **17 new original 300–500-word manuscripts** committed in `{school}/{STORY}_RESEARCH_AND_CANDIDATE.md`: Iowa 2; Wisconsin, Clemson, Virginia Tech, Boise State and Appalachian State 3 each. Existing Kinnick Wave draft completes Iowa's three.
- **3 revised Penn State manuscripts** committed in `penn-state/*_EDITORIAL_REVISION_2026-12-03.md`; original drafts, source packs and reviews preserved.
- `BATCH_B_RESEARCH_INDEX_2026-12-03.md` is the index, source status and audit queue for the batch.
- `iowa/KINNICK_WAVE_INDEPENDENT_REVIEW_2026-12-03.md` records the preliminary independent check of the previously supplied Wave story.
- **Research drafts are not independently publication-cleared**. New stories have condensed working evidence sections rather than all five separate publication documents; original period archival verification and full separate independent story-level fact checks remain to do. Do not mislabel source-rich drafts as independently audited or publication-ready.
- No preview fixture work was added for these schools. No production Supabase changes, Vercel deployment, merges, or new media rights assumed. Keep PR #37 draft.

## Batch B review checkpoint — December 3, 2026

- Conducted a **bounded source-reopening and editorial review** of all **21** article candidates (18 Iowa/new-school including Kinnick Wave, and 3 Penn State editorial revisions). Review scope and reviewer independence are explained in `BATCH_B_21_STORY_REVIEW_MATRIX_2026-12-03.md`.
- **Disposition: 19 REVISE, 2 HOLD, 0 publication-approved**. Holds are Wisconsin Bucky Badger (1949 artist's surname conflict) and Appalachian State Yosef (misleading title, stereotype/identity context).
- Saved seven school-level files `{school}/BATCH_B_SOURCE_AND_EDITORIAL_REVIEW_2026-12-03.md`, plus a complete 21-story matrix. These files contain material claim rechecks and specific remaining blockers; they are **not** a complete contemporary-archive review or independent-person editorial approval.
- No publication, new media, live database write, PR merge, fixture integration or Vercel deployment authorized or performed by this review.

## Batch B revisions checkpoint — December 3, 2026

- **21/21 revised editorial candidate manuscripts committed**: three Penn State *post-audit* revisions plus three updated manuscripts per Iowa, Wisconsin, Clemson, Virginia Tech, Boise State and Appalachian State. Index: [21 revised stories](BATCH_B_21_STORY_REVISION_INDEX_2026-12-03.md).
- All 21 revised article bodies were mechanically checked to remain within 300–500 words. Earlier manuscripts and source audits are preserved intact.
- Bucky Badger’s 1949 student surname is now supported by Wisconsin university archives and alumni reporting as **Carolyn 'Connie' Conrad**, while the Wisconsin Athletics **'Conrard'** discrepancy remains documented for transparency.
- Yosef’s historically inaccurate 'yearbook typo' headline was replaced with **'The Freshman Who Never Existed'**; its new story discusses Appalachian community pride alongside historical stereotypes.
- Other reviews' concrete changes were addressed in tracked separate files (see revision index); unresolved archival, contemporary operational and secondary corroboration questions remain.
- **Review status: Revisions completed, 0/21 publication-cleared.** No separate-person independent reviewer/founder approval, no fixtures, no DB writes, no Vercel deployment, no PR merge. Future status should distinguish completion of the editorial repair pass from full historical certification.

## Founder review handoff — December 3, 2026

- Prepared eight independently source-rechecked **representative clean story copies** covering seven schools, including Bucky and Yosef exception stories. All eight story bodies are within the 300–500-word editorial target.
- Read [Batch B founder review packet](BATCH_B_FOUNDER_REVIEW_PACKET_2026-12-03.md) for eight linked samples, documented key sources, targeted founder questions and exact publication boundaries.
- These are editorial-direction samples. The **21-story publication gate remains open**: comprehensive claim-by-claim archival audit for all revisions, full coverage of remaining 13 stories, owner approval, licensed imagery and safe fixture/deployment testing are still outstanding.
- **No live release or database work**, no merge of draft PR #37, and no change to approved BYU photo assets.

## Founder editorial approval and next implementation gate — December 3, 2026

- Founder explicitly **approved the eight representative article samples and moving forward**. Approval is recorded at [Batch B founder editorial approval](BATCH_B_FOUNDER_EDITORIAL_APPROVAL_2026-12-03.md). This approves editorial direction, **not production release**.
- Added [material-claim source checks for the remaining 13 articles](BATCH_B_REMAINING_13_SOURCE_VERIFICATION_2026-12-03.md): central dates/names/source distinctions corroborated, with unresolved archival questions labeled; no complete per-sentence certification or separate-person audit implied.
- Created [21-story research-to-fixture handoff manifest](BATCH_B_FIXTURE_HANDOFF_MANIFEST_2026-12-03.json), with proposed school IDs/slugs, source manuscript paths, media-rights blocks, and publication gates.
- Created [safe fixture implementation checklist](BATCH_B_SAFE_FIXTURE_IMPLEMENTATION_GATE_2026-12-03.md) grounded in the branch's existing `experiencePilots.ts`, `fixtures.ts`, and `scripts/test-preview-fixtures.cjs`. **Runnable Batch B fixtures not yet implemented; no Batch B build/visual testing done.**
- Before production: check canonical IDs and schema, implement & run fixture-only tests, complete archival/final claim-level validation, founder inspect hosted or local preview, separate publish approval, photo/music rights. PR #37 stays draft and unmerged.

## Production publication checkpoint — December 3, 2026

- **All 21 Batch B stories inserted into production `public.experiences`** in one successful PostgreSQL transaction. Verified IDs 301–321, 3 active rows for each of the seven schools, source links, zero new images, and no overwrites of existing Experience rows. [Release audit](BATCH_B_PRODUCTION_PUBLICATION_2026-12-03.md).
- **Important release caveat:** The public site's existing generic Experience page reads these records but currently renders full descriptions as a single continuous paragraph. A tested, two-file fix is [PR #40](https://github.com/jordanmuhlestein/celebrate-the-game/pull/40), where GitHub Actions and Vercel preview checks passed, but protected-branch merge returned **405 / 2 of 4 required status checks expected**. No bypass attempted. A live visual/HTTP check could not be completed in this environment.
- **PR #37 remains draft and unmerged**; its full seven-school fixture implementation was not created or merged. The content publication used the existing live DB-backed rendering path rather than waiting for fixture development.
- Further site-level formatting and original-archive validation remain follow-ups. This is a successful **content/data release**, not yet a fully verified presentation release.
