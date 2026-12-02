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
| South Carolina | 61 | 0 | `south-carolina/` | In progress | 0/3 | Pending |
| Tennessee | 62 | 0 | `tennessee/` | In progress | 0/3 | Pending |
| Texas | 63 | 0 | `texas/` | In progress | 0/3 | Pending |
| Vanderbilt | 65 | 0 | `vanderbilt/` | In progress | 0/3 | Pending |
| Penn State | 27 | 0 | `penn-state/` | In progress | 0/3 | Pending |
| Iowa | 18 | 0 | `iowa/` | In progress | 0/3 | Pending |
| Wisconsin | 32 | 0 | `wisconsin/` | In progress | 0/3 | Pending |
| Clemson | 2 | 0 | `clemson/` | In progress | 0/3 | Pending |
| Virginia Tech | 14 | 0 | `virginia-tech/` | In progress | 0/3 | Pending |
| Boise State | 111 | 0 | `boise-state/` | In progress | 0/3 | Pending |
| Appalachian State | 122 | 0 | `appalachian-state/` | In progress | 0/3 | Pending |
| BYU | 37 | 6 | `byu/` | Inventory complete; source review pending | 0/3 | Pending |
| Auburn | 52 | 6 | `auburn/` | Inventory complete; source review pending | 0/3 | Pending |
| Colorado | 39 | 6 | `colorado/` | Inventory complete; source review pending | 0/3 | Pending |

Research status reflects the active independent source-review work; drafts are
not counted until a complete article and claim-level citations are checked in.

## Checkpoints

1. **Inventory and isolation** - in progress. Read-only data audit complete;
   exact-branch Vercel automatic-deployment suppression added before any push.
2. **Research packages** - pending. Finish source review and candidate selection
   for all 14 schools.
3. **Fixture-only implementation** - pending. Add drafts and preview fixtures
   without production database or schema changes.
4. **Validation and review PR** - pending. Run the required checks, inspect
   browser views, then publish only to the protected work branch and open a draft
   PR marked not ready to merge.

## Current blockers and review gates

- No content is cleared for publication. Founder/editorial review and any
  applicable image rights/attribution approval remain separate gates.
- Candidate stories with unverified times, access policies, event operations, or
  disputed history must remain qualified or be excluded.
- No privileged production database credential was used. The public client key
  was used only for GET inventory reads; no writes or migrations were attempted.
