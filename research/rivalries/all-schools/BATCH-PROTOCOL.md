# CTG Rivalries — Reusable Batch Research Protocol

## Mission
Celebrate the Game helps fans enjoy their own team *and* appreciate the opposing school. Motto: “Cheer for your team. Respect your opponent. Celebrate the game.”

## Inputs at the start of each batch
1. Read `research/rivalries/all-schools/COVERAGE-INDEX.md` and issue #23 for school coverage and unresolved research.
2. Read `research/rivalries/all-schools/WAVE-01-FOUNDATION.md` and all preceding accepted wave dossiers. Identify pairs already researched. Never duplicate a pair or mistake a school nickname for its official campus identity.
3. Compare the latest `lib/rivalries/verifiedPilots.ts`, `lib/rivalries/expandedPairs.ts`, `lib/verifiedSchoolColorPalettes.json`, and current `schools` table read-only.
4. Select approximately 10–15 **unique rivalry relationships**, prioritizing school profiles with no published stories. Include named, unnamed, historic, former-conference and independently meaningful basketball relationships as relevant; don't force the same number for each school.

## One shared relationship, two school perspectives
Canonical pair key: sort the two verified `SchoolSlug` values alphabetically, then join them with `--`. For a pair involving a school without a CTG profile (FCS, Gonzaga, Saint Mary's, etc.), mark **External school — no page link**, and stage the potential article separately; do not emit `/schools/<invented slug>`.

### Required dossier contents
- Institutional identities and canonical slugs; sports (football, men's/women's basketball, others)
- Documented title or neutral descriptive name; list alternate/historic titles only when sources substantiate them
- Status: continuing/annual, intermittently renewed, historic, uncertain; distinguish sports
- Origins with exact dates where confirmed, attribution of disagreements, and uncertain/contradictory legends
- Trophies, mascots, student celebrations, histories, campus/cultural geography, interwoven families, hospitality
- Source list: preferably official athletics + university archives from **both** schools, dated articles, student newspaper scans
- Citation-to-claim matrix: every material historical claim maps to at least one direct URL and a quoted short verification snippet in research notes (not verbatim long quotes in public copy)
- Original concise card narrative and 300–500-word richer article draft, written at family/10-year-old reading comfort; sources exposed for readers
- Second-pass factual review by separate process or auditor, especially time-sensitive scheduling, realignment, origin myths, and official color values
- Official hex colors independently checked; identity/athletics distinction recorded (e.g. Utah red/white vs institutional black)
- Publication blockers and editorial status

## Visual/technical standards
- **The first three rivalries** shown; rest under **Explore All Rivalries**.
- The most significant overall rivalry first for each school; editorially curate rest by significance and storytelling, with honest sport/status labels.
- Two schools' university names appear inside split school-color bars; **do not display color names in the rivalry banner**. Opponent is linked directly, and a CTA below repeats link.
- Accessible text contrast and keyboard focus; elegant and warm, collegiate rather than aggressive sports/esports aesthetics.
- No win-loss records, rankings, triumphalist assertions, or numerical score storytelling.
- No unlicensed photos, marks, or logos; use verified colors only.
- Add published stories only to a review-approved registry; legacy Supabase rivalry rows are leads, not publication-ready.
- Avoid mutating Supabase. No new authenticated service keys, service role data access, or feedback form writes in previews.
- Use deployment-disabled research branches; verify Vercel **zero hosted previews** for new branch before and after pushing. Do not merge to main without explicit owner permission.

## Success criteria before a wave can be considered complete
- [ ] 10–15 pair dossiers with source citations, accurate status and canonical IDs
- [ ] Second-pass fact audit for all details, distinguish uncertainties and alternative names
- [ ] Original card + longer article-ready text for each pair; warm, balanced voice
- [ ] Source-verified color palette and no unlicensed media
- [ ] Research-only PR, CI passing, no Vercel Preview connected to production
- [ ] Coverage index updated with accepted research status; no unverified text silently promoted
- [ ] Owner has an editorial checklist and proposed publication sequence

## Assignment template for a Work session
> Continue Celebrate The Game's all-school Rivalries coverage program (GitHub issue #23). Read the current coverage index and prior wave dossiers. Choose 10–15 **unresearched unique pairs** that increase school coverage, preferably from the least-covered conferences. Use both institutions' official/archival sources. Produce claim-level dossier, source-backed card and 300–500-word feature article draft, independent second-pass factual audit, and a batch summary. Keep all files in a dedicated deployment-suppressed research branch; no Supabase writes, no main merge, no hosted Vercel Preview. Update the coverage matrix only with accurate research-stage statuses. Ensure every story treats fans of both schools respectfully and omits rankings, scores, victories and derision.
