# Celebrate The Game — FBS Colors We Wear research pilot

**Created:** 2026-11-30  
**Branch:** `work/fbs-colors-pilot-2026-11-30`  
**State:** Research assignment ready; NOT approved for publication.  
**Owner's decision:** Balanced autonomy. Research, review, test and commit on non-production branches; the site owner approves merging and publication.

## Purpose and principles

Celebrate The Game helps fans appreciate every university, including rivals. The motto is **"Cheer for your team. Respect your opponent. Celebrate the game."** Articles should be historically accurate, engaging, humane, uplifting and distinctive, highlighting school identity and traditions, not recent records/coaches. Quality is more important than throughput.

### Four-school pilot — ACC

Work in this order; use exact existing school slugs:
1. Clemson University — `clemson`
2. Florida State University — `florida-state`
3. Duke University — `duke`
4. Boston College — `boston-college`

These are not currently registered in `lib/schoolColorStories.tsx` on the baseline branch. Do not assume drafts or local-only work do not already exist: inspect existing repo research, prior files if supplied, and avoid overwriting.

## Authoritative source priority

1. **Official university brand/identity guides** for current colors, digital codes and context.
2. **Official archives, special collections, libraries, historical publications, student newspapers, yearbooks and university histories** for color origins, contested dates, earlier combinations, evolution and traditions.
3. Official athletics histories, alumni magazines, and university-affiliated museums.
4. Strong corroborating third-party sources *only when needed*, labeled with their limitations.

Prefer underlying contemporary documents to unsourced later recollections. Do not infer color origins, historical meanings, hex values, or exact dates from present-day logos, merchandise, hearsay or unsupported traditions. University-wide vs athletics palettes may differ; distinguish them rather than treating one as erroneous. Do not present a plausible story as fact merely because it is appealing.

## Required deliverables per school

Use `research/color-history/2026-pilot/<slug>/` and create the following four files:

1. `research-dossier.md`: present-day official school/athletic palettes with hex codes *if confirmed*; context and primary source links; proposed chronology; evidence table for every significant claim; traditions; historical uncertainties/competing accounts; at least five substantial leads investigated where available. If archival material is paywalled/inaccessible, record the gap.
2. `publication-brief.md`: narrative thesis, distinctive opening, key moments, scene-setting, title/deck options, potential reader delight, chronology, proposed citations, factual pitfalls, guidance on respecting rivals and institutional identity.
3. `article-draft.md`: an elegant, publication-grade original article with chronological/emotional coherence, engaging headings, a source list, and inline citations associated with actual claims. Do not embed unsourced historical assertions.
4. `independent-review.md`: **separate second-pass audit**. Reopen the evidence independently and compare each factual statement against its source. Mark each as **Verified / Qualified / Unsupported / Inaccessible / Disputed**. Correct errors in the article draft, then inspect the revised article again. Check dates, names, official school/athletics colors, hex codes, traditions, and link validity. Flag unresolved issues rather than erasing them.

Also create `research/color-history/2026-pilot/BATCH-REVIEW.md` recording per-school stage, source counts, critical findings, high-priority corrections, unresolved claims, and a proposed scaling decision. Include a short quality rubric (accuracy, source traceability, writing, completeness, school distinctiveness, cultural sensitivity), with evidence not mere scores.

## Research and review procedure

- First inspect the repository and existing narrative types in `lib/schoolColorStories.tsx`, and review representative articles in `lib/colorStories/`. Note that BYU, Arizona State, Arizona and Utah live inline in the central registry; count all registered stories, not just files.
- Gather the primary sources and save a **claim-by-claim evidence ledger** with URL, publisher, document/section/page, publication date if available, date checked, and a short original paraphrase of what the evidence supports.
- Distinguish documented fact, institution's own telling, a longstanding tradition/legend, and an inference. If conflicting sources exist, name the conflict explicitly, describe relative source quality, and choose defensible wording or omit the claim.
- Write the narrative only after the source ledger is viable. Avoid synthetic or repetitive boilerplate and speculative symbolism. Avoid quoting more than a brief snippet from copyrighted sources.
- Perform an independent factual audit by returning to original documents, not by merely proofreading the draft or trusting model memory. The reviewer should be prepared to reject or rewrite attractive but weakly sourced sentences.
- Perform an editorial pass for prose, tone, structure, sourcing and consistency with CTG's positive-fandom mission, then a final correction pass.
- Keep artifacts editable and version-controlled. A school with unresolved material errors is **not ready**. Never mark a school fully verified merely because all links exist.
- Check the existing `lib/verifiedSchoolColorPalettes.json` and `lib/schoolColorPresentation.ts` rules before suggesting palette changes. Preserve the distinction between authentic historical storytelling and current official university brand guidance.

## Boundaries and handoff

**No production modifications.** Do not merge PRs, push to `main`, deploy to production, write to production Supabase, create billable Supabase resources, reveal secrets, or alter existing published articles. The pilot is research and factual review ONLY. Save files on this working branch if GitHub write tools are available; if not, provide an organized file bundle with these exact paths and an index. If source access or execution limits prevent finishing all four, preserve what is complete, summarize blockers, and provide a precise resume checklist rather than inventing missing research.

When finished, report: (1) paths and commit/PR links if any; (2) concise per-school finding/verification summary; (3) unresolved questions; (4) recommendation on whether to expand to a 10–15-school research wave. **Owner approval is required before implementation of TSX pages and before merging or publishing.**

## Baseline inventory at assignment

As of 2026-11-30: Supabase `public.schools` contains **138 school rows**; GitHub `lib/colorStories/` has **30 TSX articles**, while `lib/schoolColorStories.tsx` defines **four additional inline articles** (BYU, ASU, Arizona, Utah). Thus **34 registered articles and 104 schools without registered color-history articles**. Re-check count before scaling; this is a code/data coverage inventory, not a final editorial audit.

## Start command for ChatGPT Work

> Open and follow the assignment at https://github.com/jordanmuhlestein/celebrate-the-game/blob/work/fbs-colors-pilot-2026-11-30/docs/editorial/fbs-colors-pilot-2026-11-30.md . Work in the existing `work/fbs-colors-pilot-2026-11-30` branch. Research, draft, independently fact-check, correct and document all four schools as specified, without touching production. Save work to GitHub if connected; otherwise provide structured deliverables, and report blockers clearly. Do as much as possible without asking for intermediate approvals.
