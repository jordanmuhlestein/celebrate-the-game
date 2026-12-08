# CTG — verified contributor photo withdrawals and founder retraction checks
**December 8, 2026 | DEVELOPMENT ONLY | $0 new hosting | NOT PUBLIC**

This work builds upon draft photo-intake PR #74 and founder dashboard PR #93.
It has not been merged, deployed, or activated for real visitors.

## Contributor flow

- On photo upload completion, the user is shown the individual, non-secret
  **photo receipt ID**, with a copy control. Every photo has its own ID.
- `/contribute/withdraw-photo` exists as an informational page while
  `NEXT_PUBLIC_CTG_PHOTO_WITHDRAW_UI_ENABLED` is unset. It points to
  `cheers@celebratethegame.org` for help.
- When expressly enabled after release review, it shows the existing
  account-free verified-email step, then a photo ID and optional private
  reason. The contributor must verify the **same email used to submit**.
- `POST /api/contribute/photo/withdraw` requires
  `CTG_PHOTO_WITHDRAWALS_ENABLED=1`, same-origin request, live verified-email
  browser session, valid UUID, and strict JSON input checks. It **does not**
  require `CTG_PHOTO_UPLOADS_ENABLED`, `CTG_PHOTO_LAUNCH_READY`, or an
  unpaused photo intake. Rights withdrawal must continue during an intake
  emergency pause.
- The response is *deliberately identical* whether photo ID is unknown,
  belongs to a different verified email, was already withdrawn, or hits
  the server-side request limit. It does not enable photo-ID enumeration.
  A database error returns 503 rather than implying a successful request.
- Verification of a submission address does not prove the person is the
  copyright holder. This workflow honors permission from the email account
  used to make that original contribution. Ownership conflicts or loss of
  access to the original email must follow a separate trusted founder-assisted
  support/rights-review process.

## Database / safety workflow

In **development contributor Supabase only**,
`PHOTO_VERIFIED_WITHDRAWALS_DEV.sql` adds:
- `ctg_photo_verified_withdraw(photo_id, session_digest, reason)`:
  service-role-only SQL procedure matches the live email verification session
  to the *immutable upload reservation's* HMAC email digest under a row lock,
  writes one append-only `ctg_photo_rights_withdrawals` record
  (`source=photographer_request`), transitions scanning/approved photos to
  `quarantined` through the protected state machine, and queues a CTG-owned
  website and official social-media audit.
- `ctg_photo_withdrawal_rate_windows`: service-only hashed-email counters,
  with an eight-attempt/hour limit, including guesses and duplicates. The
  count is bounded, and no plaintext email or guessed photo UUID is retained
  in the window table. A retention schedule is still needed.
- `ctg_photo_retraction_tasks`: one task per photo/channel, initially
  `needs_ctg_audit`. A completed task can record `not_published` or
  `removed_from_ctg_owned_channel` following **actual founder confirmation**.
- `ctg_photo_retraction_events`: separate immutable historical record of the
  founder's private decision. Ordinary Supabase clients have no read/write
  grants on these tables or RPC functions.
- `ctg_photo_record_retraction_review`: service-only, founder-authenticated
  route's RPC. It atomically verifies the original withdrawal exists, prevents
  double resolving a task and stores an auditable result.
- A trigger prevents updating/deleting rights-withdrawal records. A new
  license and independent review would be required for any future consensual
  regrant, rather than erasing the prior withdrawal.

Crucially, the already-protected founder review view excludes withdrawn
photos; the private preview endpoint rechecks that view before and after
Storage download. A completed review of CTG-owned channels **never**
automatically deletes copies or reopens the photo.

## Founder workflow (draft PR #93)

The existing `editor.celebratethegame.org/admin` dashboard now includes
`PhotoRetractions`, adjacent to the editor's regular queue and PhotoReview.

- `GET/POST /api/editor/photo-retractions` requires the actual, allowlisted
  Google founder account, and a separate
  `CTG_EDITOR_PHOTO_RETRACTIONS_ENABLED=1` gate. GET returns only restricted
  task metadata, not photo bytes, original/private paths, email digests or
  captions. POST validates a channel/resolution and uses the service-only RPC.
- The UI shows pending CTG website / official CTG social checks, allows
  founder confirmation, captures optional notes, and marks each reviewed.
- **This is a CTG-owned usage audit, not a global takedown**. Prior social
  reposts, browser downloads, screenshots and third-party distribution cannot
  be automatically undone. No external social-media API is called here.
- Because no CTG contributed photos have been published, there are no
  historical photo-usage records to migrate or automatically remove. Before
  launching publication, the future image publisher must be built to respect
  withdrawals and safety holds on every use.

## Tests / limitations

- `PHOTO_VERIFIED_WITHDRAWALS_TEST.sql`: transactionally verifies mismatched
  email denial, matching email withdrawal, immediate quarantine, duplicate
  denial, frozen rights record, task creation, founder CTG-owned channel audit,
  no public role grants, and hashed-email abuse limits. Entire test rolled
  back; no photo or withdrawal records retained.
- `scripts/test-photo-withdrawal.cjs`: tests same-origin, verified session,
  feature gating, generic responses, error handling, and absence of public
  Storage and publication operations.
- `scripts/test-photo-email.cjs`: confirms verified session checks remain
  available without an active Resend **sending** configuration.
- `contributor-pilot/scripts/test-photo-retractions-founder-auth.cjs`:
  founder-only listing, forged request denial, private response metadata,
  audit-only actions, separate disabled flag, and no external deletions.

**Still to do:** real verified Resend delivery/withdrawal E2E, trusted host
and malware/content-safety worker, lawful-content incident/protocol review
with qualified counsel, retention/retraction operational procedures,
verified photo publisher/removal integration, and founder go-live approval.
We must not claim those parts have shipped. The photo mode remains
**Controlled (B), paused** with all new feature flags unset; no paid
infrastructure has been provisioned.
