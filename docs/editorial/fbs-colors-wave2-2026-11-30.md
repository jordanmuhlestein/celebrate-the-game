# Celebrate The Game — FBS color history research, Wave 2 (12-school ACC cohort)

**Prepared:** 2026-11-30  
**Status:** Research-only execution brief. **Not started.** Written after a separate evidence audit of the four-school pilot.  
**Existing pilot branch:** `work/fbs-colors-pilot-2026-11-30` (do not overwrite).  
**Independent-review branch:** `review/fbs-color-pilot-independent-2026-11-30` (contains factual corrections and review documents).  
**Production permission:** NONE. Research-only, separate feature branch; no merges, data writes, or deployment.

## Objective

Extend CTG's “Colors We Wear” school-history collection without sacrificing its distinctive school narratives, historic accuracy, current official color standards or respect for opposing fans.

## School queue (exact CTG school slugs)

### Checkpoint A — four schools
1. Georgia Institute of Technology — `georgia-institute-of-technology`
2. North Carolina State University — `north-carolina-state`
3. University of North Carolina — `north-carolina`
4. Wake Forest University — `wake-forest`

### Checkpoint B — four schools
5. University of Virginia — `virginia`
6. Virginia Tech — `virginia-tech`
7. University of Louisville — `louisville`
8. University of Pittsburgh — `pittsburgh`

### Checkpoint C — four schools
9. Syracuse University — `syracuse`
10. University of Miami — `miami`
11. Stanford University — `stanford`
12. University of California, Berkeley — `cal`

All twelve slugs were present in the CTG school directory but were not registered in `lib/schoolColorStories.tsx` in the pilot baseline. Recheck the registry before any new writing: another agent or contributor may have added content. This grouping is a research workflow, not a definitive 2026 conference-membership claim.

## Mandatory approach from the pilot review

1. **Re-read the baseline pilot task** at `docs/editorial/fbs-colors-pilot-2026-11-30.md`; follow its source standards, dossier, publication-brief, article-draft and claim-audit deliverables.
2. **Before writing, read all four** `research/color-history/2026-pilot/<school>/independent-editorial-audit.md` files on the independent-review branch. Pay special attention to the Florida State green/gold versus green/white contradiction. Research quality means identifying conflicts *between university sources*, not just resolving third-party disagreements.
3. For each school seek official university identity and athletics guides separately, historical archives, digitized primary college publications, yearbooks, student press, university museums and alumni accounts. Preserve contextual differences in palette and era.
4. A reviewer from a **different session/agent** from the originating researcher must return to the sources after each checkpoint and log direct confirmation, attribution and unresolved errors. The original researcher can do a first self-review, but cannot mark the independent audit completed.
5. All statements requiring historic exact dates, formal adoption votes, named persons, color values or contested tradition origins need a claim-to-source ledger. No conjectured hexes or historical motifs.
6. If original documents remain inaccessible, explicitly state that limitation and write with attribution and a narrower scope. No blanket “fact checked” declaration without the needed historical evidence.
7. **Do not reuse images or logos without appropriate rights.** Text-only drafts and source pointers are fine.
8. Quality before scale. Keep source counts, author/voice consistency, critical corrections and any archival access barriers in a checkpoint review.
9. After **Checkpoint A**, stop expansion long enough to commit a packet, review the four-school quality rubric and decide whether B/C can proceed with revised methods. Continue if the quality gate is passed and no owner approval is required for research-only work.
10. After each checkpoint, produce a precise handoff and committed GitHub files. Do not replace a corrected source with an earlier unscreened version.

## File structure

Create a separate branch named `work/fbs-colors-wave2-2026-11-30` from the latest safe research branch (not `main`), without changing the pilot files.

For each school, save:
- `research/color-history/2026-wave2/<slug>/research-dossier.md`
- `research/color-history/2026-wave2/<slug>/publication-brief.md`
- `research/color-history/2026-wave2/<slug>/article-draft.md`
- `research/color-history/2026-wave2/<slug>/self-review.md`

Across the group create:
- `research/color-history/2026-wave2/CHECKPOINT-A.md`, `CHECKPOINT-B.md`, `CHECKPOINT-C.md`
- `research/color-history/2026-wave2/WAVE-SUMMARY.md`
- Separate independent reviewer should later add `independent-editorial-audit.md` for each school; only then a school can be marked as independently reviewed.

Use status labels `Researching`, `Drafted`, `Self-checked`, `Independent review pending`, `Independent review revised`, `Owner review`. Do not label `Published` or `Approved` unless true.

## Stop conditions and owner authority

No development application changes, no Supabase schema or data writes, no production deployment, no merging, no spending or billable services, no image publishing, no automatic changes to existing published color palettes. Owner review and merge approval must be explicit. Do not claim any background activity continues after the current Work run ends.

## Ready-to-use Work instruction

> Perform the 12-school research-only Celebrate The Game Wave 2 assignment in the document `docs/editorial/fbs-colors-wave2-2026-11-30.md` on GitHub branch `review/fbs-color-pilot-independent-2026-11-30`. Work in a new `work/fbs-colors-wave2-2026-11-30` branch. First fully complete Checkpoint A (Georgia Tech, NC State, North Carolina, Wake Forest). Use a conservative historical primary-source standard and a claim ledger. After committing the four complete research packets and initial self-review, assess the quality gate and proceed through checkpoints B and C where possible without compromising source accuracy. A genuinely independent second reviewer will audit results later, so do not label your own second pass “independent.” Do not merge, publish, deploy or modify Supabase. Commit completed research Markdown and provide a concise status report and any source holds.
