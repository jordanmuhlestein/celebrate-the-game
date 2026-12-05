# Fan photograph contributions: controlled development handoff

**Status: draft PR #74, not enabled.** The permanent editorial dashboard is
a separate protected deployment. This file does not authorize public uploads,
a dashboard deployment, or a production database migration.

## Verified development environment

- Contributor-only Supabase reference: `wkgyajmdxygnbfwxdgrz`. The CTG
  public content Supabase reference `uvyojkqnuaxxellhomsp` is NEVER a target.
- Existing contributor private schema is `ctg_contributions`. There are
  already live text contribution records in it; do not reset or overwrite it.
- The old private-schema photo tables are retained and bridged to the new
  immutable licensing, screening, and withdrawal records.
- Raw original bucket: `ctg-fan-photo-quarantine`; private, 10 MiB, JPG/PNG/WebP.
- Sanitized preview bucket: `ctg-fan-photo-safe-previews`; private, 2 MiB.
- The version 2 license limits photos to CTG's educational/editorial website.
  There is NO advertising, promotional social, merchandising, sublicensing,
  or resale permission.
- The photo files selected by the prototype form remain local-only and are
  not posted to the web server.

## Database migration provenance

These development migrations exist in the Supabase migration history.
They must be reviewed and exported into canonical repository migrations
from the actual schema before being applied to another database.

| Migration version | Name |
| --- | --- |
| 20261205053200 | create_private_photo_license_archive |
| 20261205053205 | repair_photo_license_digest_trigger |
| 20261205053743 | create_private_photo_quarantine_and_review_states |
| 20261205053911 | photo_screening_evidence_and_review_gate |
| 20261205053950 | bridge_photo_screening_to_existing_editorial_assets |
| 20261205054109 | block_legacy_photo_review_without_verified_consent |
| 20261205054217 | private_safe_photo_review_view |
| 20261205054241 | make_screened_photo_identity_immutable |
| 20261205054843 | protect_photo_rights_withdrawal_audit |
| 20261205055020 | service_only_safe_photo_preview_rpc |

Baseline migrations (already managed in the contributor pilot workflow):
`20261204031033_ctg_contributor_portal_private_foundation` and
`20261204031938_ctg_pilot_private_rpc_facade`.

Run `docs/contributor/photo-pilot-security-readiness.sql` to check the
development configuration (13 assertions). This is necessary but not sufficient
for production readiness.

## Private worker integration (developer-only)

- GitHub draft PR #74 now includes `photo-supabase-private-port.ts` and
  `photo-private-worker.ts`. These are **not deployed**; no job scheduler, public
  upload API, or external safety providers are connected.
- The atomic service-role-only Postgres promotion function is documented in
  `docs/contributor/photo-worker-private-rpc.sql` and applied **only** to the
  isolated contributor development database. It was not applied to the CTG
  school content project. This script must be reconciled into a canonical
  migration before any other database receives it.
- The port rejects all construction without founder-confirmed provider readiness,
  explicit photo upload disablement, dedicated development project URL, secret,
  and private port enable flag. Environment flags **cannot prove** provider
  availability and must never be set on an unreviewed deployment.
- Storage reads use the private quarantine bucket and server-verified original
  paths; metadata and file signatures are checked before scanners. Sanitized
  derivative writes use the private safe bucket with `upsert:false`.
- The database RPC verifies unwithdrawn image-specific license, original SHA,
  private safe object existence, scan state, age and evidence in a single
  Postgres transaction. The private worker compensates for failures with preview
  deletion and quarantine, with stalled-scan maintenance as fallback.
- Regression tests use generated benign images and mock interfaces; they are
  **not** equivalent to a real provider or a live end-to-end storage test.

## Secure founder-preview integration

`lib/contributions/founder-photo-preview.ts` is a server-only helper, NOT a
public route or complete dashboard feature. The actual protected dashboard must:

1. Verify the session in the contributor Supabase project and match the exact
   founder UUID configured as `CTG_CONTRIBUTE_FOUNDER_USER_ID`.
2. Require `CTG_PHOTO_FOUNDER_PREVIEW_ENABLED=1` only after all screening
   implementations and security tests have passed. The helper also demands
   production, original contributor DB pinned URL, and non-fixture mode.
3. Request one safe record through the privileged
   `ctg_pilot_safe_photo_preview` RPC. It returns only screened, licensed,
   unwithdrawn photo metadata; never raw original object paths.
4. Create a 45-second signed URL from the private safe-preview bucket only.
   Never sign raw quarantine images. Return no-store responses and don't log
   tokens or signed URLs.
5. Check photo permissions and withdrawal status anew on each request.
   A previously minted short-lived signed URL may continue working until expiry;
   legal takedowns additionally need object removal/cache handling.

## Launch blockers

- Qualified unlawful-content/CSAM screening provider and compliant handling
  procedure, then malware scanning.
- Trusted image decoder, metadata stripping, and safe derivative verification.
- Private upload grant / staging / worker / retry / expiry and abuse throttling.
- Connect the actual protected editorial dashboard with token authorization,
  safe preview cards, rights review, and removal workflows.
- End-to-end tests, rate limits, independent legal review of the exact license,
  and founder approval before enabling uploads.

Do not set scan-status flags directly or mark any image safe on the strength of
client-provided metadata, a MIME header, or general moderation alone.
