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
| Penn State | 27 | 0 | `penn-state/` | Three complete source packages archived; preliminary independent reviews filed; final revisions required | 3/3 checked into GitHub | Pending |
| Iowa | 18 | 0 | `iowa/` | Kinnick Wave desktop draft and evidence package archived; independent review pending | 1/3 checked into GitHub | Pending |
| Wisconsin | 32 | 0 | `wisconsin/` | Not started | 0/3 | Pending |
| Clemson | 2 | 0 | `clemson/` | Not started | 0/3 | Pending |
| Virginia Tech | 14 | 0 | `virginia-tech/` | Not started | 0/3 | Pending |
| Boise State | 111 | 0 | `boise-state/` | Not started | 0/3 | Pending |
| Appalachian State | 122 | 0 | `appalachian-state/` | Not started | 0/3 | Pending |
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
