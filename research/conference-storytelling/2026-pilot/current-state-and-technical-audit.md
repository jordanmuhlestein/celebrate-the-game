# Current-state and technical audit

## Live pages

Checked in the live browser on Dec. 4, 2026:

| Page | Current directory count | Observed issue |
|---|---:|---|
| `/conferences` | 11 directory entries; 138 schools | The headline calls all 11 entries conferences, including the FBS Independents category. Counts come from school `ConferenceID` assignments. |
| `/conferences/acc` | 17 | Lists the 17 football conference assignments and omits Notre Dame’s non-football ACC membership. |
| `/conferences/pac-12` | 8 | Lists the eight FBS schools, omits Gonzaga, and has an outdated description that omits Gonzaga. |
| `/conferences/mountain-west` | 8 | Lists the eight FBS football assignments, including North Dakota State, and omits non-football members and sport affiliates. |
| `/conferences/aac` | 14 | Lists the FBS-assigned rows; omits Wichita State and does not explain Army and Navy’s football-only membership. The page still calls the league the American Athletic Conference. |

The current conference detail page is a plain profile assembled from one `conferences` row and `schools` rows where `schools.ConferenceID` matches. It renders name, description, founded year, website and school cards. It has no source links, branding/history link, membership-type labels, article feed, or distinction between full members and affiliates.

## Production database inspection (read-only)

The production Supabase project has 138 rows in `public.schools`. Relevant schema:

- `conferences`: `ConferenceID`, name, abbreviation, slug, primary/secondary color, founded year, description, website.
- `schools`: includes a nullable `ConferenceID` FK to `conferences`; this is the current school-guide assignment and currently yields the 138-school/FBS view.
- `teams`: has a free-text `Conference` field, not a normalized conference-member relation.
- `experiences` and `content`: school-linked editorial content; no conference article model was found in the inspected schema.
- No conference-membership or conference-article table exists.

Current `schools.ConferenceID` counts are ACC 17, Pac-12 8, Mountain West 8 and American 14. These values are consistent with the live site and are not a complete institutional membership register.

The development Supabase project is active but has no tables. It is not a safe test replica of production. No database writes were made. Any new schema therefore remains a proposal until a production-like isolated database branch is available and reviewed.

## Repository and release safeguards

- Repository: `jordanmuhlestein/celebrate-the-game`.
- Starting point: clean protected `main`, commit `dbea74d3b21ec5404f0305d060de3c8e3db48ffd`.
- Active branch: `feature/ctg-conference-storytelling-pilot-2026-12-04`.
- The existing `vercel.json` suppresses deployments for listed research/feature branches. This pilot branch has been added to that suppression map before any push, so it will not create a Vercel preview while the feature is unreviewed.
- No merge, production data change, article publication, or deployment has occurred.

## Recommended data boundary

Keep `schools.ConferenceID` as the existing 138-school guide/FBS assignment. Add an independent `conference_memberships` relation for the wider athletics membership model. Each membership should reference a conference, identify an institution (with an optional `SchoolID` link when the institution is in the FBS guide), carry a season interval and a member class (`full`, `football_only`, or `affiliate`), and list the sport scope. Allow institutions such as Gonzaga, UC Davis, Grand Canyon and Wichita State even when no `schools` row exists. Enforce uniqueness for a conference, institution and season; do not force conference affiliation into the FBS school assignment.

The current `teams.Conference` text field is not suitable as a replacement because it is sport-row data without season-effective membership semantics or institution-level membership type.

The static pilot UI can use a checked-in membership fixture while the data model is reviewed. The eventual migration should be additive, reversible, and tested on an isolated production-like Supabase branch before app code depends on it.
