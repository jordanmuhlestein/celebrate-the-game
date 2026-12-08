# Respectful Fan Pledge — approved invitation and scoreboard experience

**Current decisions (December 7, 2026):** The pledge is voluntary and anonymous. **Collect no names or email addresses.** The public pledge page shows an anonymous, stadium-style “Pledges Taken” scoreboard below the pledge commitment button. Draft PR #89 is **not merged or published**; public recording remains disabled.

This document replaces the earlier optional-private-name concept. The former name field, name endpoint, name validator, and proposed production signer-name table/function have been removed from the draft. Any unused name structures in a development database are not used by the site and should be retired separately after review.

## Invitations

**Main menu:** Home → Schools → Rivalries → Experiences → Conferences → **The Pledge** → **Contribute** → **About**. “The Pledge” is a standard navigation link, not a promotional or mandatory call to action.

**Homepage:** Place the invitation **after the Daily Spotlight**, before the closing About invitation. Its copy remains:
- “One simple promise”
- “Bring your passion. Bring your kindness.”
- “We love the teams we cheer for. And we can celebrate the people cheering for the other side, too. If that sounds like your kind of game day, we invite you to read the Respectful Fan Pledge.”
- “Read and take the pledge”
- “Always voluntary. Every fan is welcome.”

**Footer:** A compact, gentle invitation on non-pledge pages: “A little more joy, together,” followed by a short message and “Read the pledge.” The regular footer includes “The Pledge.”

## Approved heading and commitment button

The pledge page's main heading is **“The Respectful Fan Pledge”**. The commitment button remains **“I Take the Pledge”** and the exact four approved pledge sentences remain untouched. This is a typography/copy refinement only; the illustrative concept image is not authorization to change the pledge text, navigation, colors, or decorative layout.

## Four locked scoreboard design decisions

1. **Classic stadium scoreboard**, not a flashy jumbotron. Heritage teal face, warm ivory illumination, thin brass trim; timeless collegiate styling.
2. **Classic seven-segment digits.** The authentic segment shapes use quiet inset display treatment, not gambling/arcade aesthetics.
3. **Below the commitment button.** Read the pledge → choose “I Take the Pledge” → celebrate community participation. In the signed state the scoreboard is shown directly after the thank-you heading, before optional school selections.
4. **Gentle scoreboard illumination** when a recorded pledge increases the aggregate counter. Short CSS-only glow, no audio or strobing; `prefers-reduced-motion: reduce` disables all count transitions.

The scoreboard title is **“Pledges Taken.”** It counts recorded pledge commitments, **not verified unique individuals**. No fanbase rankings or contest between schools. Favorite-school selections remain voluntary and are used only for aggregate reporting.

In a local read-only preview, the scoreboard displays dashes and states that no live total is available. It does not invent a count. In a development environment with intentionally enabled pledge writes, the existing read-only count endpoint supplies the aggregate; the page refreshes it every 45 seconds and increases it after a successful pledge. The future live score will use an approved production read-only aggregate endpoint, without exposing tables, receipts or service credentials to browsers.

## Privacy and founder reporting

- No name, email, account, school affiliation proof or contact list is required or collected.
- Aggregate pledge counts, UTC trends and favorite-school totals belong in the protected founder's Pledge Insights dashboard; **no named-participants tab**.
- Receipt cookies and rate-limit digests protect against accidental duplicates and trivial abuse; that does not prove each counted pledge is a separate human.
- The existing printable/shareable pledge keepsake remains available without a personal profile.

## Release gate

No live recording, Supabase production migration, Vercel switch, or PR merge is approved by this design decision. Before release: review rate limits and retention of anonymous anti-abuse metadata; verify public scoreboard count is safe, efficient and truthful; test responsive rendering, keyboard accessibility, reduced motion and production authentication boundaries; obtain explicit founder launch approval.
