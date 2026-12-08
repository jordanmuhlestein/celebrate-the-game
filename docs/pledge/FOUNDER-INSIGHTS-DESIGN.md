# Celebrate The Game — private Pledge Insights and public stadium scoreboard

**Status (December 7, 2026):** Founder approved **anonymous-only pledge participation**. The previous optional-name idea has been superseded: neither names nor emails should be collected. Both draft public pledge PR #89 and private Pledge Insights PR #91 remain unmerged, and production recording is not enabled.

## Public pledge page

- Pledge wording remains exactly as approved; participation is never required to explore CTG.
- Commitment button comes **before** the scoreboard. The public tally celebrates those who have chosen to participate, rather than pressuring visitors to sign.
- Classic stadium scoreboard in heritage teal, ivory and brass with seven-segment digits.
- Label: **Pledges Taken**, not “unique fans.” No per-school competition or individual signers directory.
- A brief scoreboard illumination when the displayed count increases. No sound, flashing, autoplay spectacle, or animation under reduced-motion preferences.
- Only a read-only, aggregate public count is appropriate; no receipt hashes or personal attributes in the scoreboard response.

## Founder Pledge Insights

The private dashboard belongs at `editor.celebratethegame.org/admin`, protected by the existing Google login and explicit founder-only authorization.

- Total recorded commitments, last 7 / 30 UTC-day counts, daily trend.
- Aggregate selections of favorite schools and number of schools represented.
- Aggregate CSV export with no receipt hashes or other individual records.
- No names tab, emails, public roster, leaderboards, personal identities, contact tools or per-person favorite-school pairings.
- Fictional preview only in draft PR #91; live data access requires a new, audited least-privilege reporting source.

## Privacy and data model

- Anonymous pledge receipt: random browser cookie; store only keyed HMAC digest server-side to deduplicate repeats from a browser. This is not verified identity.
- Short-lived keyed anti-abuse digests may be used for rate limits; do not store raw IP addresses.
- Optional favorite-school slugs are aggregate interests only, not evidence of school attendance, residency or verified affiliation.
- There is no need for a public name table, name API, email collection or outreach list.
- The old unused development-only name table and RPC should be retired in a separately reviewed dev cleanup; **the guarded future production schema no longer defines them.**

## Release and security gates

1. Keep both draft PRs separate until independent security, visual, accessibility and UX QA pass.
2. Verify no personally identifying data appears in the public count endpoint or founder aggregate CSV.
3. Use a least-privilege, read-only reporting path to production; never copy a production service-role key to the client.
4. Test scoreboard count freshness and reliability, polling load/caching, error handling and accurate wording.
5. Obtain the founder's explicit go/no-go for the production migration and publication.

The decisions above replace the earlier optional-name dashboard plan.
