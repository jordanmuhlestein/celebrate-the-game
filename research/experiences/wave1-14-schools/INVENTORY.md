# Experiences Wave 1: Baseline Inventory

**Audit date:** 2026-12-02 | **Branch base:** `bedd15c20515241660dff86c9b43d7ce884afea1` (`origin/main`)
**Method:** Supabase REST reads with the public client key using `GET` only. No
mutation request, production database credential, schema change, or migration
was used.

## Database snapshot

| Measure | Observed |
|---|---:|
| Schools | 138 |
| Experience records | 176 |
| Schools with at least one Experience | 30 |
| Experience photo relation rows | 2 |
| Big 12 Experience records | 95 |
| SEC Experience records | 71 |
| Big Ten Experience records | 10 |
| Records with `source_url` | 0 |
| Records with `image_url` | 0 |
| Records with a full description at least 1,200 characters | 0 |
| Records with `visitor_tip` | 159 |
| Records with `why_it_matters` | 159 |
| Duplicate slugs / exact school-and-name pairs | 0 / 0 |

Conference counts were checked against the live conference ID/name mapping
(Big 12 = 4, SEC = 2, Big Ten = 3); they are not inferred from school names.
Both photo relation rows point to Experience ID 26, BYU's LaVell Edwards Stadium
record. The existing BYU photo pilot is file-backed and documented separately in
[`byu/`](../byu/).

## Target school coverage

| School | School ID | Existing row count | Existing candidate rows |
|---|---:|---:|---|
| South Carolina | 61 | 0 | None |
| Tennessee | 62 | 0 | None |
| Texas | 63 | 0 | None |
| Vanderbilt | 65 | 0 | None |
| Penn State | 27 | 0 | None |
| Iowa | 18 | 0 | None |
| Wisconsin | 32 | 0 | None |
| Clemson | 2 | 0 | None |
| Virginia Tech | 14 | 0 | None |
| Boise State | 111 | 0 | None |
| Appalachian State | 122 | 0 | None |
| BYU | 37 | 6 | See detailed rows below |
| Auburn | 52 | 6 | See detailed rows below |
| Colorado | 39 | 6 | See detailed rows below |

All 18 existing target rows have a non-empty legacy description, `visitor_tip`,
and `why_it_matters`; none has a populated `source_url`, `official_url`, or
`image_url`. Description lengths range from 67 to 119 words. This is a baseline
of current database content, not source verification or publication approval.

## Existing target Experience records

Word counts below are from `full_description`; IDs and slugs are the stable
database identifiers. Rows are listed in current display order.

| Experience ID | School | Slug | Name | Order | Words |
|---:|---|---|---|---:|---:|
| 6 | BYU | `cougar-walk` | Cougar Walk | 1 | 83 |
| 7 | BYU | `y-mountain` | Y Mountain | 2 | 80 |
| 8 | BYU | `roc` | ROC | 3 | 67 |
| 9 | BYU | `cougartail` | CougarTail | 4 | 76 |
| 10 | BYU | `marriott-center` | Marriott Center | 5 | 79 |
| 26 | BYU | `lavell-edwards-stadium` | LaVell Edwards Stadium | 6 | 101 |
| 161 | Colorado | `colorado-ralphie-run` | Ralphie Run | 1 | 109 |
| 162 | Colorado | `colorado-folsom-field` | Folsom Field | 2 | 98 |
| 163 | Colorado | `colorado-pearl-street-stampede` | Pearl Street Stampede | 3 | 83 |
| 164 | Colorado | `colorado-ralphies-road` | Ralphie's Road Pregame Festival | 4 | 75 |
| 165 | Colorado | `colorado-golden-buffalo-marching-band` | Golden Buffalo Marching Band | 5 | 81 |
| 166 | Colorado | `colorado-old-main-norlin-quad` | Old Main & Norlin Quad | 6 | 86 |
| 179 | Auburn | `auburn-jordan-hare-stadium` | Jordan-Hare Stadium | 1 | 119 |
| 180 | Auburn | `auburn-war-eagle-flight` | War Eagle Flight | 2 | 104 |
| 181 | Auburn | `auburn-toomers-corner-rolling` | Toomer's Corner Rolling | 3 | 105 |
| 182 | Auburn | `auburn-tiger-walk` | Tiger Walk | 4 | 102 |
| 183 | Auburn | `auburn-neville-arena` | Neville Arena | 5 | 102 |
| 184 | Auburn | `auburn-samford-hall` | Samford Hall | 6 | 105 |

The initial upgrade candidates are documented for comparison only; final
selection depends on claim-level source review and editorial fit. Preserve all
six live rows for each existing school; this research branch proposes upgrades
to only three per school and does not change the database.
