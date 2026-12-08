# CTG fan photographs — proposed safety and incident response procedure
**December 8, 2026 | DRAFT — legal/safety review required | NOT an approved policy**

## Non-negotiable boundaries

CTG is a small, welcoming educational college-sports project. We will not
assume that a valid-looking JPEG, a virus-free ClamAV scan, an email
verification or a contributor's checked box establishes that imagery is lawful
or safe to show to an editor. No user image is public or founder-visible until
the separately cleared private-preview process is actually working.

The founder's main editorial dashboard is for **cleared sanitized photos,
captions and rights**, not for screening potentially illegal images. In
particular, **do not ask the founder to browse unfiltered quarantined
originals**, and never send originals or suspected unlawful content to a
general-purpose AI moderation service.

## Proposed manual-first workflow (requires approval and implementation)

1. **Private receipt:** Contributor verifies their email and agrees to the v3
   per-photo license. The service puts the original in Supabase's nonpublic
   quarantine bucket and records an exact byte digest and receipt. No raw
   previews or web/social publication.
2. **Technical malware check:** A trusted isolated worker verifies the
   original's path, byte signature and SHA-256 against its server-side receipt.
   A local `clamd` Unix-socket scan with fresh definitions returns a separate
   malware-only verdict. A blocked or uncertain result stays inaccessible.
   **Clean is not lawful-content clearance.**
3. **Qualified restricted content-safety review:** Before any derived image
   becomes available to the founder, implement a separate, strictly
   restricted preclearance process with trained reviewer(s) and a written
   incident protocol. This human-first path must be intentionally designed
   for photographs of people and children and must not simply repurpose the
   founder's editorial queue. Which reviewer/provider is qualified, what
   materials may safely be viewed, and what screening can be performed are
   **not yet approved**.
4. **Safe rendering only after approved preclearance:** A restricted
   image-processing worker decodes and rasterizes a cleared source,
   re-encodes it as a small WebP, strips EXIF/location metadata and performs
   signature/size/dimension checks. Save only to the separate PRIVATE safe
   preview bucket. If decoding or safety verification fails, maintain the
   quarantine hold. No auto-publishing.
5. **Independent promotion evidence:** Record the actual malware receipt,
   authorized lawful-content preclearance reference, sanitized derivative
   and immutable rights agreement. A server-only transition (not a browser
   toggle) promotes to `safe_for_review` only if all independent checks pass.
   The founder view additionally verifies receipts and rights withdrawals.
6. **Founder editorial decision:** The existing editor dashboard shows only
   permitted sanitized previews with caption/credit. The founder may
   approve to a private library, request follow-up or decline. No decision
   automatically publishes to the site or official social channels.

## Handling suspected unlawful imagery or other high-risk content

- If a qualified reviewer or service has a credible concern, **immediately
  stop ordinary processing, founder preview and all reuse**. Mark the record
  `quarantined`; restrict access to the designated incident owner and, where
  needed, counsel or authorized investigators. Do not reprocess automatically.
- Do not knowingly redistribute, download for casual inspection, email,
  screenshot, or copy suspected unlawful material into support tickets,
  analytics, logs, or consumer moderation tools. Preserve only necessary
  access-limited metadata and hashes unless authorized preservation rules
  require protected evidence.
- Establish, with qualified U.S. counsel, whether CTG is a provider covered
  by 18 U.S.C. § 2258A, how to report to NCMEC's CyberTipline where applicable,
  what `actual knowledge` triggers, deadlines, who is the point of contact
  and what retention/preservation duties apply. The statute does not itself
  prove that CTG is a covered provider. Seek relevant law enforcement guidance
  when legally appropriate; do not make ad-hoc copies.
- If the source contains identifiable minors, follow a separate, explicit
  permission/privacy check before editorial publication. Until approved,
  founder photo review continues to exclude these submissions.
- Permit a designated incident owner to pause photo intake and temporarily
  suspend all preview publication. Do not automatically delete any stored
  file if an incident or lawful preservation hold may apply.

## Retention, privacy and access

- The email-verification tables store digests of submitted addresses rather
  than plaintext; access is service-only. The intake may need a separate
  verified way to contact the contributor for rights or follow-up requests.
- Version per-photo permissions and editorial decisions; don't silently
  replace a prior agreement. A later rights withdrawal must block further use
  and invalidate private previews immediately.
- Purge *empty, expired* abandoned upload reservations only after storage is
  confirmed empty and no associated accepted photo/rights record exists. Do
  not automatically delete objects containing actual uploaded bytes until
  retention and incident procedures are reviewed.
- Keep founder access restricted to the existing allowlisted Google account.
  Store no private image bytes in logs, emails, unrestricted analytics or
  public CDN paths. Audit access to any future restricted content-safety
  reviewer interface.

## Minimum approvals before any public fan photo submission

- [ ] Written incident protocol and applicable reporting obligations reviewed
      by counsel; the responsible point of contact is identified
- [ ] Qualified safety preclearance process and reviewer supervision agreed
- [ ] Real ClamAV host, fresh signature health, isolated worker and failure
      recovery tested with harmless fixtures
- [ ] Secure preview sanitization and release evidence validated end-to-end
- [ ] Malware-only technical receipts are never mistaken for lawful-content
      clearance
- [ ] Photo permissions/children/privacy reviewed and documented
- [ ] Retention, preservation, withdrawal and breach response approved
- [ ] Founder dashboard tested and public photo upload remains paused until
      specific founder go-live authorization

## Primary sources and review references

- U.S. federal statute (current text as of October 15, 2026):
  https://uscode.house.gov/us/usc/119-124/t18/s2258A/
- National Center for Missing & Exploited Children (CyberTipline):
  https://www.missingkids.org/gethelpnow/cybertipline
- ClamAV protocol and Docker operational guidance:
  https://docs.clamav.net/manual/Usage/ClamdProtocol.html
  https://docs.clamav.net/manual/Installing/Docker.html

**This draft is a design artifact, not legal advice, not an approved safety
process, and not evidence that any image has been screened or authorized.**
