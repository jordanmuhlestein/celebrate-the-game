# Celebrate The Game — Founder photograph queue handoff
**December 8, 2026 | Draft PR #93 | NOT DEPLOYED | No photographs published**

## Editor experience

The original protected founder dashboard at `editor.celebratethegame.org/admin` now includes `PhotoSettings` and `PhotoReview` alongside the text correction/story queue.

- **PhotoSettings**: Controlled (B) three photos/rolling 7 days or Open (A), emergency pause; writes founder-only and audited. Unpause remains locked until separate operational readiness approval.
- **PhotoReview**: Only independently cleared, privately sanitized images; status views Awaiting review / Needs follow-up / Approved for private library / Declined / All. Shows school, caption, proposed credit, photographer identity (private), rights version, people/child disclosures. Notes and decisions: `approve_library`, `needs_follow_up`, `decline`.
- **Approving for library DOES NOT publish** or make a public website/social image. No other publication action is exposed.
- Preview is fetched by browser JavaScript with the verified founder JWT in an Authorization header, not as a link or query string. The server rechecks clearance and rights withdrawal before and after downloading only from `ctg-fan-photo-safe-previews`. It returns a private, no-store WebP; the client creates a short-lived Blob URL that is revoked when the review changes.
- The editor's existing Google account allowlist and same-origin checks are reused. No second dashboard, no photo-specific Google accounts, no public storage URLs.

## Separate, AI-independent safety-clearance model

In the dedicated contributor development Supabase project `wkgyajmdxygnbfwxdgrz`, `contributor-pilot/docs/photo-founder-private-review-dev.sql` installs:

1. `ctg_photo_founder_clearances`: dedicated trusted-service-only evidence for verified original digest, malware scan, metadata-stripped safe derivative, **independently reviewed lawful-content preclearance**, and safety procedure versions/receipt references. These columns are NOT proof by themselves; a properly qualified private worker must generate them. No public or founder route can insert clearance records.
2. `ctg_photo_editorial_decisions`: append-only decisions with founder UUID, action, optional notes and timestamp. Only service role can insert; views read latest decision without overwriting history.
3. `ctg_photo_founder_ready`: `security_invoker`, restricted service-role view joining signed/uploaded-and-verified photo reservations, matching v3 licenses and copyright permissions, verified photograph safety state, corresponding clearance, safe private Storage object, and absence of rights withdrawal. **Until the external safety workflow is approved and produces real evidence, this view returns no photographs.**
4. `ctg_photo_editorial_decide`: service-only RPC that locks a photo, rechecks its clearance and rights, and appends a private decision. No publication tables or URLs are changed.

Identifiable **children are held out** of the founder-visible photo review until a separate age/privacy policy is approved. This is an extra temporary launch safeguard, not a permanent change to CTG's intended full-sports photo scope.

## Security and integration details

- Server routes: `GET/POST /api/editor/photo-review` and `GET /api/editor/photo-review/[photoId]/preview`.
- `CTG_EDITOR_PHOTO_REVIEW_ENABLED=1` is required even to access cleared-photo review. **It has NOT been enabled.** Founder auth remains mandatory.
- Neither API can expose a quarantine image or consent record to the public. Return metadata does not include derivative path, email/session digests, IP digests, or storage keys.
- Server image proxy refuses paths that don't match `safe/<photoUUID>/<sanitized-name>.webp` and refuses incorrect/oversized WebP.
- Security regression in `contributor-pilot/scripts/test-photo-review-founder-auth.cjs` uses offline mocked clients and verifies 401/403/404/409/503, decision input restrictions, no signed link exposure, safe bucket-only access and no-store response.
- Database rollback-only regression `contributor-pilot/docs/photo-founder-review-test.sql` verifies that valid-looking submitted image/license metadata without separate safety evidence never enters the queue, and public roles cannot select review records or invoke decisions.
- CI includes the private-photo review test in `.github/workflows/validate-contributor-pilot.yml`. The isolated pilot build, typecheck, lint, existing text contributor tests and main app isolation passed at https://github.com/jordanmuhlestein/celebrate-the-game/actions/runs/48100692978 .

## Critical remaining blockers — not a go-live package

- **No operational image scanning worker is deployed.** Previous PR #74's scanner expects unavailable specialized/AI checks and must not be bypassed with synthetic 'passed' values.
- **No real source for the independent safety-clearance records exists yet.** Establish an appropriately reviewed, lawful process for child-safety response and isolated malware/image sanitization. Review legal reporting and retention obligations with qualified counsel before accepting public photos.
- The existing preclearance process in PR #74 uses an outdated AI evidence schema. The new manual-first clearance requirements must have a verified generation and promotion workflow before any founder preview is enabled. Do not simply set `screening_state='safe_for_review'`.
- Photo storage's old worker adapter originally required a legacy submission ID even for new direct uploads. PR #74 was updated to check new private stored reservations and SHA-256. That code still needs operational integration tests with actual scanner.
- Real secure staging integration (verified email -> signed private upload -> ClamAV/qualified preclearance -> sanitized WebP -> safety clearance -> founder-only review -> private library) has **not run**.
- Need abandoned/quarantined-object cleanup and incident-preservation rules, contributor contact/withdrawal flow, and a method for using founder-approved photos on the public site or official social accounts only when specifically chosen.
- No production deployment, no changes to production flags, no public photo intake, no purchase of services and no publishing authorized. Obtain final founder approval and legal/security checks before changing any launch switches.

## Test status as of writing

Both draft PRs remain unmerged; this feature is in development. The founder-review SQL lives in this branch; the staged verified-email, private upload, worker and v3-license code lives in draft PR #74. The development database stays Controlled (B), paused, with zero real photo receipts.


## $0 milestone: one-way emergency safety holds (December 8, 2026)

The approved founder-only editor now has a **Place on safety hold** control in the
existing private photograph review panel. The founder selects a reason:
privacy concern, rights dispute, technical recheck, or content-safety
escalation. A confirmation prompts before action.

- New `POST /api/editor/photo-hold` calls the service-only
  `ctg_photo_place_safety_hold(uuid,uuid,text)` RPC, only after verifying the
  allowlisted founder's Google identity, same-origin and exact bounded fields.
  It does **not** depend on the photo-review feature switch: when the photo
  queue is disabled, an already-known photograph can still be put on hold.
  There is no GET, unhold or public action.
- `contributor-pilot/docs/photo-founder-safety-holds-dev.sql` was applied
  to the isolated contributor **development** Supabase project. It creates
  an RLS-enabled `ctg_photo_safety_holds` table, with one unremovable record
  per photo, founder ID, reason and timestamp; public/authenticated roles
  have no table grants or EXECUTE permission.
- The RPC uses `FOR UPDATE` to serialize the state transition with founder
  editorial decisions. It changes awaiting_scan, scanning or safe_for_review
  records to quarantined using the existing guarded state machine, retains
  originals/evidence, and never reopens a photo. A second hold is refused.
- The founder review `security_invoker` view now also excludes ALL photos
  with a safety hold, in addition to the existing rights-withdrawal,
  lawful-content, malware-clean and sanitized-derivative requirements.
  The private preview endpoint checks that same live view before AND after
  a Storage read, so a newly held image cannot intentionally be served from
  an outdated eligible record.
- `contributor-pilot/docs/photo-founder-safety-holds-test.sql` verifies
  quota-free rollback-only synthetic hold behavior: a held photo becomes
  quarantined, repeated requests fail, no editorial approval is recorded,
  returning it directly to review is forbidden, public roles cannot invoke
  the RPC, and the founder view checks the hold table.
- `contributor-pilot/scripts/test-photo-review-founder-auth.cjs` now tests
  unauthorized/forged hold requests, nonpublishing hold responses, a true
  founder's ability to hold while photo review is disabled, and the fact
  that the route never fetches the original.

**The distinction from a rights withdrawal matters:** a precautionary hold
does not assert a photographer's copyright has been withdrawn, nor does it
settle a child-safety incident. The existing
`ctg_photo_rights_withdrawals` table and view suppression remain in place;
actual rights claims must be verified outside the public review panel before
an authorized withdrawal record can be made.

**Operational limitations:** a hold prevents new founder review requests and
future publication eligibility when publication uses the protected view.
It does not retroactively erase browser screenshots, third-party social
reposts, an already cached/downloaded image, or files published by any
separate mechanism. A production publishing/retraction pipeline is **not**
built yet and must honor the hold and withdrawal records and any caching
removal obligations. No public photos or existing website pages are affected.

**Status:** DEVELOPMENT ONLY, all photo features disabled, no release or
unhold path, no paid service. An approved human safety/incident procedure,
persistent malware worker, real dev Storage E2E, verified publication and
withdrawal workflows and founder final signoff still block public launch.


## Contributor rights withdrawal + CTG-owned retraction checks (Dec 8)

New source files in draft PR #93:
- `app/admin/PhotoRetractions.tsx`: an additional **small panel in the existing founder-only dashboard**, showing verified withdrawal follow-up by CTG's website and CTG's official social accounts. No images, private object paths, email identities or copyrighted image bytes are loaded.
- `GET/POST /api/editor/photo-retractions`: requires real Google founder authentication and separate `CTG_EDITOR_PHOTO_RETRACTIONS_ENABLED=1` flag. POST additionally verifies same origin, exact allowed channel/resolution, bounded notes, and records the action through a service-only SQL RPC. **Flag remains unset**.
- `scripts/test-photo-retractions-founder-auth.cjs`: tests founder-only rights follow-up, no public access, no outside-origin submissions, no publication/deletion operations and disabled-flag behavior. This regression runs in `.github/workflows/validate-contributor-pilot.yml`.
- The original protected `PhotoReview` preview already joins against the *current* `ctg_photo_founder_ready` view, which excludes `ctg_photo_rights_withdrawals` and `ctg_photo_safety_holds`. No future publication should bypass those restrictions.

The development contributor database package is documented in draft PR #74 at
`docs/contributor/PHOTO_VERIFIED_WITHDRAWALS_DEV.sql` and
`docs/contributor/PHOTO_VERIFIED_WITHDRAWALS_HANDOFF_2026_12_08.md`.
A previously verified submitter can request withdrawal with the photo receipt
ID and the **same verified email** used for their upload. The server protects
against unknown photo IDs and mismatched addresses without revealing photo
existence. A legitimate request records a permanent rights withdrawal, takes
the photo out of safety/review eligibility, and queues two CTG-owned usage
audits. An audit resolution requires founder confirmation; no automatic CTG
social API deletion or global removal is claimed.

**Go-live remains blocked:** no public photo feature flag changed, no deployed
image worker/content-safety reviewer, no approved incident protocol, no proven
real email-withdrawal end-to-end delivery, and no existing photo publishing
or takedown integration. Production still has no user-submitted CTG photos.
No new paid services were selected.
