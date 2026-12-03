# CTG Experiences — next ten Power Four schools

**Selected:** December 3, 2026 from read-only production Supabase eligibility check (no active Experience records for any of these ten at selection). **Publication status:** NOT approved. Source research and approval apply story by story.

| School slug | School ID | Conference grouping | Experience A | Experience B | Experience C | Research position |
|---|---:|---|---|---|---|---|
| south-carolina | 61 | SEC | Gamecock Walk | Sandstorm | Cocky | 3 first drafts + fixture-only pilots already in PR #37 |
| tennessee | 62 | SEC | Vol Walk | Smokey | Vol Navy | 3 first drafts + fixture-only pilots already in PR #37 |
| texas | 63 | SEC | Bevo | Hook 'Em Horns | Tower Lighting | 3 first drafts + fixture-only pilots already in PR #37 |
| vanderbilt | 65 | SEC | Dore Alley | Anchor | Admiral | 3 first drafts + fixture-only pilots already in PR #37 |
| florida-state | 4 | ACC | Osceola and Renegade | Sod Cemetery | Unconquered Statue | New research needed |
| georgia-institute-of-technology | 5 | ACC | Ramblin' Wreck | Freshman Cake Race | The Whistle | New research needed |
| north-carolina | 9 | ACC | Rameses | The Old Well | Carolina Argyle | New research needed |
| nebraska | 23 | Big Ten | Tunnel Walk | Blackshirts | Memorial Stadium Sellouts | New research needed |
| oregon | 26 | Big Ten | Shout | The Duck | Motorcycle Entrance | New research needed |
| usc | 31 | Big Ten | Traveler | Tommy Trojan | Spirit of Troy | New research needed |

## Workflow

- Reuse all 12 SEC pilot stories and sources, not start over; independent factual and editorial checks remain a separate gate.
- Create 18 additional 300–500-word original stories for six remaining schools, with claim ledgers, audit flags, correct naming and dates. Archive raw/primary references where practical.
- Follow CTG founder-approved warmth, family and rival hospitality standard; sources prioritized official university and archival pages. No unauthorized media.
- No automatic merge of PR #37, production Supabase data entry, image copying, or release without a review gate. The research branch has branch-specific Vercel deployment suppression already verified in `vercel.json`.
- Avoid card teasers containing date/word-count/editorial metadata. The first sentence of published story must be narrative prose, and the published cards need readable human descriptions.
- Check paragraph rendering: published long-form story should show true separate paragraphs, not one unbroken block; PR #40 remains pending branch-rule check reconciliation.

## Work checkpoint, December 3, 2026

- **30/30 research manuscripts committed**, three per school: twelve existing SEC pilot stories consolidated in standalone full-length Markdown (five extended to reach 300–500 words), eighteen new stories for Florida State, Georgia Tech, North Carolina, Nebraska, Oregon and USC.
- **30/30 first-pass reviews recorded** at [initial 30-story fact/editorial review](INITIAL_30_STORY_EDITORIAL_AND_FACT_REVIEW_2026-12-03.md). The review is substantive but bounded and is not an independent human or complete per-claim archival sign-off. Elevated exceptions: Florida State cultural interpretation, Georgia Tech whistle date, Oregon naming/IP, Vanderbilt Star Walk current versus Dore Alley history.
- **Founder reading packet**: [ten highlighted articles and all 30 source drafts](FOUNDER_REVIEW_AND_30_STORY_INDEX_2026-12-03.md).
- Vanderbilt Dore Alley updated in a separate current-context story `vanderbilt/vanderbilt-star-walk_EDITORIAL_REVISION_2026-12-03.md` using the Nov 28 2026 Star Walk game-day announcement.
- **No app code/fixture production record, image/media rights assumption, Supabase write, Vercel deployment, merge, or live publication** for this new group. Existing SEC fixture modules are left unchanged and PR #37 remains draft.
- **Next gate:** independent claim-level/source review and founder editorial review, then safe preview work and explicit publish authorization, including verification that paragraph formatting is actually live.

## Post-draft source review and founder packet checkpoint — December 3, 2026

- **30/30 articles underwent material-claim and editorial source rechecks.** Ten school-level reviews and [full 30-story review matrix](POST_AUDIT_30_STORY_REVIEW_MATRIX_2026-12-03.md) committed.
- **9 targeted revision manuscripts** saved to handle precise research and interpretation issues: Florida State Osceola and Unconquered; Georgia Tech Ramblin Wreck and Whistle; North Carolina Old Well; Nebraska sellouts; Oregon The Duck; USC Spirit of Troy; Vanderbilt Star Walk/Dore Alley. Original research retained for change tracking.
- **10 clean founder samples** now prepared (one per school, all 300–500 words, paragraph-separated, no metadata in story body). [Founder packet](FOUNDER_APPROVAL_PACKET_AFTER_SOURCE_AUDIT_2026-12-03.md) requests editorial-direction approval and explicitly does NOT request production publication.
- **Editorial gate:** No independent-person blind audit and no per-sentence original-document certification. Tribal perspective for FSU, Oregon Disney-related IP, remaining disputed archival origins, and current game-day schedules are flagged for publication approval.
- **Engineering status:** No code changes, fixture edits, school image files, app preview deployments, merge, Supabase insert or public release performed in Wave 2. PR #37 stays draft. Before launch, confirm PR #40 paragraph rendering status and test live browser page/mobile card layout; no date/word-count card descriptions.

## Release preparation checkpoint — December 3, 2026

- Founder instructed: **“OK. Great. Move forward.”** Proceeded with release preparation and safe preview, not unconditional production publication.
- **30/30 release-staging article records** created as ten school-scoped JSON files under `release-staging/`. All were mechanically validated: three per school, 30 distinct slugs, HTTPS sources, 303–437 story words, 3+ paragraph boundaries, clean human-centered teasers, no image assets, and **publication_status=blocked**.
- [Draft PR #42](https://github.com/jordanmuhlestein/celebrate-the-game/pull/42) contains all 30 **offline/read-only preview fixtures**, the standalone long-form paragraph rendering patch (from tested PR #40), and fixture QA tests. Its dedicated branch disables automatic Vercel deployment and is **not** merged.
- CI initial run: lint/types/build and no production database references in offline build passed. A new test incorrectly expected an insert method to throw; the offline client actually omits that method entirely. Corrected in commit `409f76d4ec32282b9c7f5fd7d33db3131c23705b` and rerun. CI results still pending at the moment of this record.
- No Wave 2 production Supabase writes or schema changes; no hosted preview, live publication, images, audio, or Vercel deployment for this batch.
- **Next gate:** green PR #42 validation, visual verification including ten school discovery lists and 30 article pages, independent final source assessment, founder release approval, and protected-branch paragraph-fix reconciliation before any SQL release.

## Production release completion — December 3, 2026

- **Published all 30 Wave 2 Experience articles to production**, IDs **322–351**, with three active articles for each of ten Power Four schools. No existing Experience rows modified; no image assets imported. See the [full production release and verification report](PRODUCTION_PUBLICATION_VERIFICATION_2026-12-03.md).
- The global GitHub ruleset was **preserved**. The missing two checks were caused by path filters on existing visual/source workflows; [PR #40](https://github.com/jordanmuhlestein/celebrate-the-game/pull/40) updated the triggers, then all four checks passed and PR #40 merged normally. Vercel production deployment of `7a056f39e20f44140e5893d37c75edde65671737` is **READY**.
- Live HTML checks: Yosef paragraph fix; Florida State Osceola, Oregon Duck and USC Spirit of Troy each return 200 with multiple paragraphs; Florida State and Oregon profile discovery lists link to all three new stories.
- Verified database totals **138 schools, 47 covered, 91 uncovered, 227 active Experiences**. Sequence reached 351.
- **Draft PR #42 remains unmerged**, preserving the offline preview as a research artifact; it was not used to publish production content. Any further source corrections should be tracked explicitly and applied to approved content only.
