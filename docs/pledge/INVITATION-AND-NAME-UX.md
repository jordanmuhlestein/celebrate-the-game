# Respectful Fan Pledge — invitation and private-name experience

**Approved direction (December 7, 2026):** Founder approves an optional name, visible only to the founder, with fully anonymous pledges still welcome. Founder also asks for a discoverable, gentle invitation on the main menu, homepage, and other pages' footers.

**Status:** Development-branch UI staged for review in draft PR #89; no public release, merge, or production write enabled.

## Recommended and now staged placements

**Main menu:** `The Pledge`, a short standard navigation link after Conferences and immediately before Contribute, with About last. Final approved order: Home → Schools → Rivalries → Experiences → Conferences → The Pledge → Contribute → About. Same priority and styling as other destinations; never a forced action. Mobile includes it in the existing accessible navigation drawer. The responsive menu breakpoint has been increased to avoid crowded desktop links at medium widths.

**Homepage:** After the daily editorial discovery section and before the closing About invitation, a welcoming editorial feature:
- Eyebrow: “One simple promise”
- Heading: “Bring your passion. Bring your kindness.”
- Copy: “We love the teams we cheer for. And we can celebrate the people cheering for the other side, too. If that sounds like your kind of game day, we invite you to read the Respectful Fan Pledge.”
- CTA: “Read and take the pledge”
- Reassurance: “Always voluntary. Every fan is welcome.”

This preserves the three approved core routes (Schools, Rivalries, Experiences), the daily story feature, and the homepage About link. The pledge is an invitation, not a required fourth discovery door.

**Universal footer:** A slim, quiet invitation, including the text “A little more joy, together” and “Everyone is invited to read our Respectful Fan Pledge” plus a “Read the pledge” link. It appears on existing site pages except `/pledge` and child pledge routes, where repeated invitations would be awkward. A standard “The Pledge” footer navigation link is also included. This uses the heritage teal and brass palette with readable mobile wrapping and keyboard focus styles.

**Never:** modal/pop-up prompts, automatic pledge recording, required navigation gates, negative language about fans who don't pledge, required email capture, or repeated promotional interruptions while reading articles.

## Name choice after the pledge

The name step appears **after** the visitor has already taken the pledge, not on the initial pledge screen. It is marked “(optional)” and says that the name is visible only to the founder, never public. Anonymous pledges count equally.

- An optional plain-text name (Unicode, max 80 characters / 256 UTF-8 bytes).
- The visitor explicitly clicks “Save my name privately”; no implicit name collection or analytics name capture.
- No email address, account, public profile, public roster, or automatic outreach.
- A “Remove a saved name” action uses the same secure receipt cookie to clear a name without deleting the anonymous pledge. Because there is no email or account, removing a name after the receipt cookie has been lost needs a separately approved support/privacy process.
- The names table is restricted to service-role server operations, with RLS enabled; the API never returns the actual name. The future founder dashboard must perform independent founder-only authentication and avoid public name exports.
- Development-only storage and RPC are staged and have passed a save/replace/clear test inside a rolled-back transaction; the production proposal remains guarded and has not been executed.

## Dashboard recommendation

In the protected editorial app, add Pledge Insights with total pledges, daily and monthly counts, optional-school aggregates, and a **private named participants** panel (names and pledge dates only). Keep the school aggregate charts separate from individual names; do not connect individual favorite-school choices to identities or publish those associations without distinct consent. Do not create a new public `/admin` route merely to display names.

## Release readiness

1. Run the full regression, fixture visual and disposable PostgreSQL/PostgREST suites on this draft branch.
2. Visually review the homepage/menu/footer invitations and post-pledge optional name step for responsive/a11y usability. Founder has approved the direction, not yet a final production screenshot.
3. Review independent editorial-app source/auth before implementing a private named-signer view.
4. Resolve retention/deletion policy, hosted Supabase permissions, Vercel proxy trust boundary, and release security checklist.
5. Obtain founder's explicit go/no-go approval before production migration, deployment, or recording enablement.
