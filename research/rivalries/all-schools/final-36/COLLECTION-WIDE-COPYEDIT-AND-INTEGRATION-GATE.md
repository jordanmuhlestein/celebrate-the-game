# Rivalries final-36: collection-wide copyedit and integration release gate

**December 1, 2026**  
**Status: all 27 article manuscripts have completed source-led material-claim review and a reader-facing collection-wide proofreading pass. NOT authorized to publish.**

## What was performed

1. Reopened all 27 article candidates from the dedicated research branch.
2. Scanned full feature bodies for meta-editorial phrasing, duplicated explanations, audience-hostile caricatures, overpromises about future schedules, and confusing source/database discussion.
3. Revised nine articles in this proofread: Wake Forest–NC State (duplicated 1910 origin), Tennessee–Vanderbilt (removed CTG process aside), North Texas–SMU (removed instruction to the publisher), Air Force–Army–Navy (removed reference to the article itself), Boston College–Notre Dame (removed instruction-like language), New Mexico–New Mexico State (removed research-disagreement aside), Missouri State–Arkansas State (replaced defensive 'don't call it a rivalry' language), NDSU–SDSU (improved future schedule tense) and Jacksonville State–Kennesaw State (stronger natural opening).
4. Rechecked all 27 feature-body word counts; all remain inside **300–500 words**.
5. Confirmed no feature-body text contains plain references to CTG publishing process, database errors, source-checking, 'reader-facing' or 'published story' (search-based sanity check only; not full automated semantic certification).
6. Kept historical qualifications and editorial holds in the manuscript supporting notes and six detailed evidence ledgers.

## Final-body word counts on research branch

| Feature | Words |
|---|---:|
| [airforce-academies](features/airforce-academies.md) | 345 |
| [arkstate-memphis](features/arkstate-memphis.md) | 352 |
| [baylor-texas-tech](features/baylor-texas-tech.md) | 374 |
| [boston-college-notre-dame](features/boston-college-notre-dame.md) | 392 |
| [buffalo-akron](features/buffalo-akron.md) | 332 |
| [charlotte-appstate](features/charlotte-appstate.md) | 358 |
| [colorado-nebraska](features/colorado-nebraska.md) | 348 |
| [delaware-jmu](features/delaware-jmu.md) | 322 |
| [emu-cmu](features/emu-cmu.md) | 365 |
| [hawaii-wyoming](features/hawaii-wyoming.md) | 342 |
| [jaxstate-kennesaw](features/jaxstate-kennesaw.md) | 323 |
| [latech-southernmiss](features/latech-southernmiss.md) | 333 |
| [liberty-coastal](features/liberty-coastal.md) | 332 |
| [maryland-west-virginia](features/maryland-west-virginia.md) | 338 |
| [missouri-kansas](features/missouri-kansas.md) | 342 |
| [missouri-state-arkstate](features/missouri-state-arkstate.md) | 343 |
| [ndsu-sdsu](features/ndsu-sdsu.md) | 317 |
| [newmexico-nmsu](features/newmexico-nmsu.md) | 366 |
| [north-texas-smu](features/north-texas-smu.md) | 356 |
| [odu-jmu](features/odu-jmu.md) | 363 |
| [sacstate-ucdavis](features/sacstate-ucdavis.md) | 346 |
| [samhouston-texasstate](features/samhouston-texasstate.md) | 327 |
| [temple-rutgers](features/temple-rutgers.md) | 400 |
| [tennessee-vandy](features/tennessee-vandy.md) | 315 |
| [tulsa-okstate](features/tulsa-okstate.md) | 355 |
| [uconn-umass](features/uconn-umass.md) | 323 |
| [wake-ncstate](features/wake-ncstate.md) | 379 |

**Count: 27 distinct articles.** Counts are whitespace-delimited word counts of feature bodies (excluding titles, cards, source notes); punctuation conventions may produce minor differences from editorial CMS word counts.

## Release-blocking and editorial exceptions

**A. Historical and attribution caution (copy can already avoid claims):**
- Temple–Rutgers official documents report different aggregate series totals. Keep counts out unless the university reconciles them. Correct first date and future schedule are recorded separately.
- North Texas–SMU Safeway Bowl origin (Matt Simon 1994 supermarket challenge) has 2023 retrospective journalistic attribution, but no recovered contemporaneous 1994 quotation. Preserve *reported* provenance, not an unattributed historical quote.
- Missouri–Kansas: 1850s slavery-era Kansas/Missouri border violence predates 1891 football and must never be treated as a jocular game origin; final historical-context sensitivity check advised.
- Louisiana Tech–Southern Miss: 'Rivalry in Dixie' is a historically attributed term; do not adopt as an unqualified CTG slogan or imply all fans endorse it.
- ODU–JMU: the Royal Rivalry Trophy is photographed on display in 2026, but the identity of its final student designers/fabricators is not proven. Keep 2022 art-department involvement as plans.
- NDSU–SDSU: verify with NDSU-side primary reporting and check post-2026 FBS-transition schedule before asserting uninterrupted future annual play.
- 2027–2033 agreements: verify *latest* schedules again immediately before release, especially Temple–Rutgers, Charlotte–App State, Tulsa–OSU, UConn–UMass and Missouri State–Arkansas State.
- A final human editorial proofread, cross-campus perspective and external URL health test must happen on the complete integrated page copy before release.

**B. Product/visual blockers:**
- External rivals: UC Davis and South Dakota State are NOT currently internal directory schools. Create labeled external-opponent cards/articles without fabricated `/schools/...` profile routes.
- Three-way award: Commander-in-Chief's Trophy involves **Air Force, Army and Navy**. Avoid reusing a two-school-only component.
- All 20 proposed new palettes require review of official current digital values, university-vs-athletics scope, and accessible text contrast before live use.
- School logos and archival/trophy photographs are not reusable merely because research cites institutional webpages. Maintain rights records; in absence of rights use original school-color graphics with no documentary misrepresentation.
- Site implementation must be on an isolated branch with deployment suppression; use read-only fixtures because historic Vercel previews shared production Supabase. Test phone and desktop cards, article routes, links, canonical IDs, and 138-school school-to-rivalry coverage.
- Include prior rivalry batches in global release QA: final-36 manuscripts pass this research-copyedit gate, but this document does **not** certify all previously researched rivalry stories.
- **Owner must authorize merge and public publication separately after visible test results.**

## Work that can begin next

1. Create a dedicated deployment-suppressed rivalry integration branch from a verified existing base, preserving original research branch.
2. Inspect the actual rivalry data model, published cards, article routes and current read-only fixture setup; determine how an article can be linked by one or more school cards and how three-way/external relationships should appear.
3. Implement one of each special case behind fixture-only isolation, then implement 27 reviewed features and school palette metadata with tests.
4. Complete visual/copy/source review on all integration pages; seek release approval only after verified results.

## Safety

This is a **research/editorial-only** change. No main merge, production data writes, trademark/photo ingestion, hosted preview deployment or public publish action has been performed by this copyedit. The existence of completed review notes does not remove the remaining release gates.

**Motto:** Cheer for your team. Respect your opponent. Celebrate the game.
