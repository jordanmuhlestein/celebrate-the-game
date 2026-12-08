# Celebrate The Game — Conference History Phase 1 release audit
**Date:** December 8, 2026  
**Scope:** Finish and polish the existing ten current-conference timelines and ten historical-library entries. **No new conference research or pages in this release.**

## Editorial corrections prepared for this release

- **1921 Southern Conference founding:** Previous SIAA milestone mistakenly asserted that only eight SoCon founders came from SIAA. The Southern Conference's own founding account states all **fourteen** came from SIAA and lists the institutions. Corrected the SIAA event, its school list, and the research ledger.
  - https://soconsports.com/sports/2008/6/30/177772.aspx
- **Dixie Conference formation (early 1930s):** Reworded a 1932 SIAA milestone that implied the first Dixie Conference was created in 1932. Institutional accounts date its origins to approximately 1930; Saylor documents nine schools in the early grouping. Both histories remain expressly separate from the 1948 league and 1963 USA South predecessor.
  - https://samfordsports.com/news/2008/6/30/070108aaa_338
  - https://digital.la84.org/digital/api/collection/p17103coll10/id/8041/download
- **Sun Belt 1976:** Replaced an indirect 2004 ULM source on the 1976 founding card with Georgia State Athletics' article listing the six original member institutions and the August 4 founding.
  - https://georgiastatesports.com/news/2013/7/1/208504360.aspx
- **Southern Conference 2026:** Replaced a difficult-to-access legacy source with Tennessee Tech's primary July 1, 2026 admission announcement, naming it the 11th full member.
  - https://ttusports.com/news/2026/7/1/7_1_2026_285

## Historically consequential source spot-checks

These **spot-checks** confirm the cited facts, *not* every statement in 243 dated full-roster events.

| History | Source checked | What it establishes |
| --- | --- | --- |
| Big Ten | https://bigten.org/sports/2026/7/21/about-big-ten-conference.aspx | Seven schools formalized the association on Feb. 8, 1896; Michigan temporary departure, Chicago withdrawal, Michigan State admission; later expansions |
| ACC | https://theacc.com/sports/2026/1/30/GEN_0130265701.aspx | May 1953 seven founders; 1953 Virginia; 1971 South Carolina; 1978 Georgia Tech; exact 2024 SMU/Cal/Stanford arrival dates |
| Big 12 | https://big12sports.com/news/2020/7/10/big-12-conference-commemorates-25th-anniversary.aspx | Feb. 25, 1994 founding; 1996–97 first competitions |
| Big East | https://www.bigeast.com/sports/2026/9/10/BE_history_090926.aspx | Seven founders in 1979; current institution recounts 2013 reorganization and eleven members after UConn returns |
| Sun Belt | https://georgiastatesports.com/news/2013/7/1/208504360.aspx | Six charter institutions in 1976 |
| Sun Belt (today) | https://sunbeltsports.org/news/2026/7/1/general-sun-belt-officially-welcomes-louisiana-tech.aspx | July 2026 Louisiana Tech arrival, fourteen full members, and current roster |
| Pac-12 | https://pac-12.com/news/2026/6/30/general-the-new-pac-12-conference-officially-launches-with-the-addition-of-seven-full-time-members.aspx | Nine full members after seven July 1, 2026 arrivals |
| SWC | https://www.tshaonline.org/handbook/entries/southwest-conference | December 8, 1914 charter schools and the 1996 final member destinations |
| WAC | https://uacsports.com/sports/2023/4/28/about-history-wachistory.aspx | July 27, 1962 six charter institutions and historical admission roster |
| SoCon | https://soconsports.com/sports/2008/6/30/177772.aspx | All 14 founders from the SIAA, 1932 SEC split, 1953 ACC split |
| SoCon (today) | https://ttusports.com/news/2026/7/1/7_1_2026_285 | Tennessee Tech enters July 1, 2026 as its 11th member |
| MAC | https://getsomemaction.com/news/2014/6/27/GEN_0627142615.aspx?path=general | Modern membership admission dates (e.g. Bowling Green 1952 full competition) |

## Interface and safety refinements

- Archived leagues ending with zero active members now present the last **pre-closure member schools**, explicitly labeled as such; the source event's real closure remains unchanged.
- Historical pages no longer imply extinct conferences still have membership "today".
- All three timeline variants support native touch scrolling, more reliable captured mouse dragging, 44×44 mobile navigation buttons, visible keyboard-focus outlines, and reduced-motion preferences.
- Both school-color accents remain visible when focused; modern colors are correctly presented as illustration only.
- Founding-group labels on the SIAA archival timeline remain accurate while the page-level notice explains that the association's **entire annual member roster** is not reconstructable.
- No Supabase writes, no user data, no new historical pages, no change to existing public URLs.

## Tests and release boundary

- Existing `scripts/check-conference-membership-timelines.mjs` checks event ordering, nonduplicate additions, valid removals, cited source presence, and all seventeen final full-membership counts. **It is not an independent historical fact checker**.
- `scripts/test-conference-history-final-qa.cjs` adds regression protection for 14 SIAA charter founders, the closed-conference display, valid historical destination links, and accessibility behavior.
- Preserve known limitations: sport-specific affiliates are distinguished but not fully reconstructed; older conference sources sometimes disagree on admission date versus competition date; the 1894 SIAA meeting has a one-day source disagreement; a complete annual SIAA roster is not supported.
- Run GitHub Actions lint, TypeScript, all regression tests, fixture Next.js build, and membership-history checks before merge. Verify Vercel production commit and public-domain alias afterward.
- **Visual limitation:** rendered desktop/mobile screenshot comparison requires an interactive browser and remains an independent manual spot-check. Source/CSS inspection and automated builds cannot certify pixel-perfect visual behavior.

## Scope closed

Do **not** use this QA phase to research or publish additional leagues. Preserve historical expansion ideas already in issue #94 as deferred. Any future research should require an explicit new user decision.
