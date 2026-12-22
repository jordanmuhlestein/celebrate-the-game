# School logo readiness — implementation and rights checklist

This system intentionally contains **zero university marks** and **zero approved licenses**.
Uploading a file does not enable its display. All uses require explicit approval.
This is infrastructure only, not a university licensing project.

## Design decisions, approved December 8, 2026

- Adaptive hybrid: initials on school directory, profile, rivalry and large homepage feature when logos are unavailable; color-only conference cards and historical timelines.
- School profile: prominent 148px identity panel desktop, 96px on mobile; the school name remains dominant.
- Rivalries: equal-sized identity panels, even when only one mark is approved.
- Experiences directory: approved logos may appear inside existing school-color banners. Without a license, unchanged banner.
- Homepage: logos and initials in **large spotlight only**; search, discovery doors and compact spots remain text/color only.
- Historical conference timelines: color-only even when a contemporary mark is approved.
- Backgrounds: per-asset, university-authorized primary / ivory / specific HEX. Never alter the original art.

## Adding a licensed logo, later

1. Confirm rights from authorized licensor **in writing** for the exact asset, CTG website context(s), presentation, placement and duration. Web permission does not extend to social posts or merchandise.
2. Confirm the brand guide, color/background/clear-space instructions, source and license document; retain approval reference privately in founder records.
3. Review the file for copyright, malware, format and metadata; produce a clean PNG, WebP or AVIF file. No SVG is accepted by the resolver until a specific secure SVG review is implemented.
4. Add approved asset at `public/approved-school-logos/<stable-school-slug>/<filename>.png` (or WebP/AVIF). **Do not use remote URLs.**
5. Add one `SchoolLogoLicense` entry to `approvedSchoolLogos` in `lib/schoolIdentity.ts` with licenseReference, licensor, dates, allowed website uses and per-asset approved treatments. Keys must be the existing school slug, not an invented ID.
6. Run `node --test scripts/test-school-logo-readiness.cjs`, lint, TypeScript, build and responsive review; approve a PR. Images will appear automatically only in authorized contexts.
7. Before expiration, remove/renew the grant; withdrawn permission must result in removing asset and registry entry, rebuilding/redeploying, and purging CDN content as required.

## Engineering boundaries

- Reuse existing DB school IDs and `SchoolSlug` for contemporary schools; historical-only identities remain color-first.
- No new Supabase migrations, paid media services, or logo administration UI.
- Keep `SchoolColorAccent` and `getConferenceSchoolAppearance` to protect the existing 12px primary rail, 6px secondary ribbon and 7.5%/3.5% subtle color wash.
- Keep original editorial URLs and content. The visible school name labels logo-adjacent images accessibly.
- Deny pending, missing, revoked, expired, malformed, remote, SVG, and out-of-scope assets.
- Use image-loading error fallbacks. Preserve accessible contrast and mobile text wrapping.

## Know Your Opponent (December 22 revision)

- KYO adds a dedicated website-use context, `kyo`, checked on both the license and asset. A profile grant alone is not enough.
- The KYO logo slot is hidden when no approval exists and all logos are suppressed in the print layout. Explicit print/handout permission and a separate print approval workflow must precede any logo on printed tailgate materials.
