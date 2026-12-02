# Celebrate The Game — 89 full rivalry articles, release readiness

**Prepared December 2, 2026**  
**Editorial status:** Founder approved 12 newly expanded articles for integration.  
**Publication status:** NOT DEPLOYED. Main website unchanged.  
**Integration branch:** `research/ctg-rivalries-full-articles-12-2026-12-02`, stacked PR #36.

## Complete collection inventory

| Research / publication group | Unique full articles |
|---|---:|
| Published Wave 1 | 10 |
| Published Wave 2 | 10 |
| Published Wave 3 | 10 |
| Published Wave 4 | 10 |
| Published Wave 5 | 10 |
| New 36-school coverage (PR #34) | 27 |
| Founding/legacy short-only expansion approved by founder (PR #36) | 12 |
| **Total, on completed integration branch** | **89** |

All **89 IDs are unique** and represent **89 canonical rivalry relationships**; existing cards are reused. All article bodies have 300–500 words. A prior 138-school fixture/registry audit established at least one rivalry for each current CTG school profile. Two rivals outside the CTG directory, UC Davis and South Dakota State, continue to link to their institutions' athletics websites. The Commander-in-Chief's Trophy belongs to **Army, Navy and Air Force** together.

## What changed since founder approval

- Imported `featuresShortOnly12.json` in the same `fullArticles.ts` lookup as all prior waves, without creating new `id`s.
- Added a high-visibility founding-stories grid to `/rivalries`, led by the Holy War and Iron Bowl; removed the outdated short-only presentation and replaced the 77-story count with the verified 89-story count.
- Added comprehensive regression test `scripts/test-rivalry-complete-89.cjs` with exact count, word-length, duplicate-ID and route requirements.
- Updated the prior research test to require approved articles in the resolver, instead of forbidding their use.
- Added 12 paired school-link HTML checks to the isolated read-only screenshot workflow, plus representative desktop/mobile captures for six classic articles.
- Recorded founder's editorial approval in each article research file; source ledgers and caveats remain accessible.
- Integrated the founder-provided Air Force Academy and NDSU color guidelines only from their institutional palette references; this does not authorize university branding imagery.

## Release verification: exact-head requirements

- [ ] GitHub **Lint, types, and regression tests** passing on latest PR #36 commit
- [ ] GitHub **Fixture preview isolation** passing on latest PR #36 commit
- [ ] GitHub **Read-only fixture render and screenshots** passing on latest PR #36 commit; visually inspect representative mobile and desktop output
- [ ] GitHub **Source URL check (diagnostic only)** passing on latest PR #36 commit; manually resolve definite broken URLs. Some institutional hosts block bots despite publicly available pages
- [x] Checked 89 unique feature IDs, no duplication, 300–500 words each in repo data
- [x] No production DB migrations, seed scripts, new unlicensed media, or approval-bypassing automated deployment
- [x] Dedicated branch Vercel deployment explicitly disabled
- [ ] Required GitHub `main` branch ruleset active and verified — [Issue #35](https://github.com/jordanmuhlestein/celebrate-the-game/issues/35)
- [ ] Founder authorizes final merge and production publication after reviewing these release results

## Safe release order after the release gate is resolved

1. Merge approved [PR #33](https://github.com/jordanmuhlestein/celebrate-the-game/pull/33) (previously published rivalry corrections) first.
2. Rebase/retarget approved [PR #34](https://github.com/jordanmuhlestein/celebrate-the-game/pull/34) against `main` and rerun exact-head tests. Merge if green and authorized.
3. Rebase/retarget this [PR #36](https://github.com/jordanmuhlestein/celebrate-the-game/pull/36) against updated `main`, rerun full tests, inspect samples, and merge only after owner release authorization.
4. Monitor the resulting Vercel production deployment (commit, READY status and domain assignment). Confirm that every one of the **138** school profiles has at least one working rivalry discovery route, every one of the **89** feature URLs is valid, and the two external-opponent links remain truthful.
5. Review production logs for errors, and revert/roll back if material failures appear. Never upload unlicensed school photographs or logos as part of the release.

## Remaining caveats

The historical sources have been subject to a deliberate second source-led factual pass by ChatGPT, **not an independent external human fact-check**. Historical exceptions remain documented in the per-story research ledgers. Publication approval is a separate founder action from approval of draft prose. University color standards do not themselves grant logo or photography rights.

**No production merge or deployment is performed by this checklist.**

*Cheer for your team. Respect your opponent. Celebrate the game.*
