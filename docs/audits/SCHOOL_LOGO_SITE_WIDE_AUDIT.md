# School logo audit — implementation map

Reviewed school identity components on `main` December 8, 2026. Implemented on a branch with zero licensed marks. Deliberately preserve all existing URLs and articles.

| Surface | Implemented approach | Fallback |
| --- | --- | --- |
| School directory `SchoolsDirectory` | shared 64×69px mark | plain initials and existing school colors |
| School profile `schools/[slug]` | large 148px responsive mark | initials, 96px mobile |
| Conference membership `ConferencePilotPage` | existing `SchoolColorAccent` with centralized approval resolver | original 12px primary rail, 6px secondary accent and color wash |
| Conference historical `ConferenceTimeline`, SIAA and Dixie | pass `historical` to the same accent; no modern marks | existing historical color treatment |
| Featured rivalries `RivalryDirectory` | equal mark area per school | initials in each school panel |
| Full rivalry article `rivalries/[id]` | balanced marks per school | initials in each school panel |
| Rivalries on school profiles `SchoolRivalriesSection` | equal marks per team, including three-team matchups | initials |
| Experiences directory `ExperienceDirectory` | logo, when permitted, inside existing primary-color banner | unchanged school banner |
| Experience detail `experiences/[slug]` | restrained optional mark near school breadcrumb | unchanged school breadcrumb |
| Homepage lead `DailySpotlight` | equal mark panels only in large lead | initials |
| Compact daily spots, search suggestions, navigation and discovery doors | intentionally no logo addition | existing text and illustrations |
| Inline prose and historical names | intentionally no logos | normal editorial text |

## Licensing and preview rules

- Use `approvedSchoolLogos` in `lib/schoolIdentity.ts`. The previous `approvedConferenceSchoolLogos` name remains a compatibility alias, not an independent registry.
- Approved assets are local, raster-only, under the stable school's dedicated asset path.
- The resolver checks status, dates, approval reference, asset source, exact use and permitted background.
- No DB migration required.
- Permission to display on the website is not permission to sell or post merchandise or social content.
- Logo failure is a color/initials fallback; no generic, unaffiliated, or imitation logos.
- CI runs no-logo default, license scope, expiration, revoked rights, unsafe assets and historical exclusions.
- Before release: verify desktop/tablet/mobile screenshots, color contrast, image failure, keyboard links, and CI success.
