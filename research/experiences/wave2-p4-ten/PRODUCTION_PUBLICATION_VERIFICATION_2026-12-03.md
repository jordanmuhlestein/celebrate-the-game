# Wave 2 — Ten Power Four Schools: Production Publication and Verification

**Publication date:** December 3, 2026  
**Founder authorization:** “OK. looks good. lets move forward.” followed by “OK. Proceed.”  
**Result:** **30 Experiences published, verified active across 10 schools.**

## GitHub and deployment

- The protected-branch merge obstacle was identified precisely using [ruleset #28573449](https://github.com/jordanmuhlestein/celebrate-the-game/rules/28573449): it required four status checks, but the visual QA and source-diagnostic workflows had PR path filters excluding `app/experiences/[slug]/**`.
- [PR #40](https://github.com/jordanmuhlestein/celebrate-the-game/pull/40) extended the existing two workflow path filters to Experience pages. **No GitHub ruleset protection was removed or bypassed.**
- All four required checks passed: Lint/types/regression, Fixture preview isolation, Read-only fixture render/screenshots, and Source URL diagnostic.
- PR #40 **merged normally** via squash to `main` as commit `7a056f39e20f44140e5893d37c75edde65671737`.
- Production Vercel deployment `dpl_3cQRAxixt7qJjCiZvBULRwdB6Ngb` built **READY**, matching the merged commit.
- Verified 200 HTML response and multiple distinct `<p>` paragraphs for existing Yosef Experience; no leftover word count metadata.

## Production Supabase transaction

- Project `uvyojkqnuaxxellhomsp`, table `public.experiences`.
- Before insertion, the highest published Experience ID was **321** and the identity sequence was at **321**; no Experience rows existed for the ten target schools.
- From 10 validated `release-staging/{school}.json` packages, staged two explicit SQL insert fragments in `release-staging/INSERT_GROUP_A_2026-12-03.sql` and `INSERT_GROUP_B_2026-12-03.sql`.
- Used **one** PostgreSQL transaction with guards for preexisting maximum ID, identity sequence value and absence of rows for target school IDs. Both 15-row inserts ran within that same transaction.
- Verified before commit: exactly **30 new** rows, 30 distinct slugs, `active_flag=true`, no `image_url`, nonempty `source_url`, clean `short_description`, and true blank-line paragraph boundaries in `full_description`.
- Transaction committed successfully, assigning IDs **322–351**. No previously existing Experience record was updated or deleted.

| School | School ID | Experience IDs |
|---|---:|---|
| South Carolina | 61 | 322–324 |
| Tennessee | 62 | 325–327 |
| Texas | 63 | 328–330 |
| Vanderbilt | 65 | 331–333 |
| Florida State | 4 | 334–336 |
| Georgia Tech | 5 | 337–339 |
| North Carolina | 9 | 340–342 |
| Nebraska | 23 | 343–345 |
| Oregon | 26 | 346–348 |
| USC | 31 | 349–351 |

## Verified coverage after publication

- **138** total schools
- **47** schools with at least one active Experience
- **91** without one
- **227** active Experience rows
- All 30 new rows active and image-free; identity sequence advanced to **351**

## Rendered production page checks

Fetched the **actual READY production deployment** via the authorized Vercel URL fetch mechanism.

- `/experiences/appalachian-state-yosef`: HTTP 200, visible paragraph container and multiple separate paragraph tags, no metadata.
- `/experiences/florida-state-osceola-and-renegade`: HTTP 200, multiple paragraph elements, two other school stories linked, no leaked editorial metadata.
- `/experiences/oregon-the-duck`: HTTP 200, multiple paragraph elements, links to Shout and Motorcycle Entrance, no leaked editorial metadata.
- `/experiences/usc-spirit-of-troy`: HTTP 200, multiple paragraph elements, links to Traveler and Tommy Trojan, no leaked editorial metadata.
- `/schools/florida-state`: HTTP 200, links to all three of its new Experiences.
- `/schools/oregon`: HTTP 200, links to all three of its new Experiences.

**Verification limit:** This is a production HTML/content and data audit, not a manual visual inspection of all 30 live pages on multiple devices. The separate offline GitHub PR #42 screenshot workflow was green, but it is not a license or proof of production media rights.

## Rollback plan (NOT executed)

Any rollback must be explicitly authorized. Verify all 30 **exact** slug/ID pairs against `release-staging` payloads and live DB; confirm no user content or `experience_photos` or other references were added after release; back up any changed rows; then delete or deactivate only IDs **322–351** within a transaction. **Never delete by school_id** since that could remove unrelated content added later.

## Outstanding editorial and operations follow-ups

- Maintain the earlier archival/source exception register, including cultural context of Florida State's Seminole Tribe relationship, historical first-use ambiguities and Oregon's Duck/Disney image rights. No unlicensed photographs, recordings, logos or proprietary art were used.
- Exact seasonal travel routes, timing and access must be derived from current university guides; historical narratives are not authoritative visit instructions.
- PR #42 remains a **draft offline fixture preview** and was not merged; its repository content is not the production database publication path.
- Continue independent historical audits and correct any subsequent editorial issues with specific traceable production updates.

**Cheer for your team. Respect your opponent. Celebrate the game.**
