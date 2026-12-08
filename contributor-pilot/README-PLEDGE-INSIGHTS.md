# Founder Pledge Insights — anonymous aggregate preview and launch boundary

**Status:** Draft PR #91; separate from public pledge draft PR #89. No real pledge records, production secrets, migrations, deployments or publication are authorized.

## Mission and privacy decisions

The founder has approved **anonymous-only** pledges: no name field, email field, public signers directory, private names tab, registration, or pledge-to-newsletter marketing. The public pledge page will show a **classic stadium scoreboard** with the aggregate number of **Pledges Taken**. A recorded pledge is not verified to equal one unique human.

The scoreboard is below the commitment button. Traditional illuminated seven-segment digits, teal/ivory/brass styling, and a brief CSS-only glow when the count rises. Reduced-motion settings disable the glow. No invented preview numbers are ever represented as live.

## The editor feature

The private Pledge Insights page remains in `contributor-pilot/app/admin/pledge-insights`, behind the existing Google sign-in and explicit founder-UUID server allowlist.

The editor preview reports only aggregate participation:
- Total recorded commitments, last 7/30 UTC-day counts, and 30-day trend.
- Number of represented schools and aggregated favorite-school selections.
- Aggregate-only CSV export, with no receipt hashes, names, emails, IP addresses, or record-level data.

Example figures in `lib/pledge-insights-fixture.mjs` are fictional. The endpoint `GET /api/editor/pledge-insights` requires founder authorization **before returning sample data**, plus `VERCEL_ENV=preview` and `CTG_PLEDGE_INSIGHTS_PREVIEW_FIXTURE=1`. No live data is wired or visible.

## Proposed production reporting contract (NOT IMPLEMENTED)

```
asOf (UTC), timezone,
total, last7Days, last30Days,
representedSchools, pledgesWithFavoriteSchools,
daily [{ date, count }],
topSchools [{ slug, count }]
```

No names, individual school selections, cookies, receipt hashes, user identifiers, or internet addresses may appear in the public count response or the founder aggregate report.

## Production protections

- Keep the public pledge API separate from the existing editor Supabase development project.
- Use a scoped, read-only public total endpoint for the scoreboard. Protect against abusive polling; refresh on a modest interval and after successful affirmation.
- Do not embed service-role keys in browsers. Restrict any editor-specific reporting read source to a reviewed, least-privilege server-side path.
- No production Supabase schema, Vercel toggle, publishing, or branch merge is approved by this draft.
- The existing name-related **development-only** database table/function from earlier experiments are unused and should be removed during a separately reviewed development cleanup; the public pledge draft removes the name API and future production schema.
- Before launch: test phone/desktop layout, screen readers, reduced motion, browser retries, cache headers, privacy/anti-spam retention and accurate count behavior; obtain explicit founder go/no-go approval.
