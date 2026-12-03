# Wave 2 — Ten-school release readiness and safe preview handoff

**December 3, 2026.** Ten Power Four schools, 30 original Experience manuscripts. **Founder instruction:** “OK. Great. Move forward.” Interpreted as permission to advance verification and build a safe preview, not as an unconditional production data-release order.

## Accomplished

- **Thirty** revised research candidates preserved under `research/experiences/wave2-p4-ten/{school}/`. 30/30 first-pass source rechecks are in school-level audits; nine source-specific corrected candidate files retained separately.
- **Ten** clean editorial samples prepared in `FOUNDER_APPROVAL_PACKET_AFTER_SOURCE_AUDIT_2026-12-03.md`; editorial approval of every story and factual certification have NOT yet been granted.
- **Ten release staging JSON packages**, `release-staging/{school}.json` (three stories each), were extracted from the latest available manuscripts. Mechanical validation confirmed **30 unique slugs, 10 distinct school IDs, three rows per school, all 300–500 words, 3+ paragraphs, HTTPS source links, zero image assets and zero teaser/editorial metadata leaks**. The staging records explicitly set `publication_status: blocked` and are NOT SQL or production records.
- **Isolated offline preview draft PR #42**: https://github.com/jordanmuhlestein/celebrate-the-game/pull/42. Based on `main`, not the oversized research branch. Contains the same 30 photo-free articles in read-only fixture rows, a borrowed tested longform paragraph renderer from PR #40, and tests checking source links, IDs, prose length, teaser cleanliness, BYU continuity and mutation fail-closed behavior.
- **No automatic hosted deployment**: `vercel.json` explicitly suppresses the preview branch `feature/ctg-wave2-p4-ten-offline-preview-2026-12-03`. No production DB mutations, images or app changes on `main` from this wave.

## Required gates before anyone claims a reviewable hosted preview

1. GitHub Actions PR #42 checks (site validation and isolated visual QA) must complete with success. Build or typecheck failures must be repaired and rerun.
2. Explicitly choose a safe preview workflow: retain branch-specific Vercel deployment suppression unless environment credential isolation and permissions are verified and founder approves enabling a hosted preview. A local/offline build may substitute for hosted preview when possible.
3. Exercise all 30 unique Experience slugs, all ten school discovery-card lists, actual mobile and desktop layouts, special typography, no image fallbacks producing broken images, existing BYU galleries, no request to production Supabase, no secret-bearing environment variables.
4. Confirm PR #40's main-branch merge status separately; its two-file paragraph fix is included in PR #42 only to make offline preview readable, **not** to bypass PR #40's protected-branch checks.
5. Conduct final individual claim-by-claim factual and separate editorial review (especially Osceola & Renegade's Seminole Tribe perspective, Oregon's modern Duck identity, Georgia Tech whistle date discrepancy and Vanderbilt's Star Walk).
6. Founder reads ten representative stories and authorizes the separate final website publication release; then verify live Supabase row conflicts, prepare backup/rollback, merge appropriately checked code and release with production verification.

## Publication status and proof points

**This wave has zero approved production records and zero live releases.** All staged story bodies and metadata are review artifacts. Do not confuse a draft PR or a READY hosted preview with publication approval.

**Earlier site's relevant issue:** The original 21-story release displayed one long paragraph when full description text included blank lines. PR #40's longform renderer is still a protected-branch issue until merged; Wave 2 explicitly requires paragraph breaks in live presentation before future database insertion.

**Motto:** Cheer for your team. Respect your opponent. Celebrate the game.
