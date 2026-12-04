# Wave 3 — Membership, founding-date and color audit

**Research date:** December 4, 2026  
**Database scope:** Read-only comparison of public.conferences and public.schools against official conference sources for the 2026–27 season. No database writes were performed.

## Current full-member comparison

| Conference | Official 2026–27 full-member roster | Production school assignments | Result |
|---|---|---|---|
| Big Ten | Illinois, Indiana, Iowa, Maryland, Michigan, Michigan State, Minnesota, Nebraska, Northwestern, Ohio State, Oregon, Penn State, Purdue, Rutgers, UCLA, USC, Washington, Wisconsin (18) | 18 corresponding schools | Match |
| Big 12 | Arizona, Arizona State, Baylor, BYU, Cincinnati, Colorado, Houston, Iowa State, Kansas, Kansas State, Oklahoma State, TCU, Texas Tech, UCF, Utah, West Virginia (16) | 16 corresponding schools | Match |
| SEC | Alabama, Arkansas, Auburn, Florida, Georgia, Kentucky, LSU, Missouri, Mississippi State, Oklahoma, Ole Miss, South Carolina, Tennessee, Texas, Texas A&M, Vanderbilt (16) | 16 corresponding schools | Match |

These are conference full members, not lists of every school that competes in a selected sport. For example, Big Ten associate members and Big 12 sport-specific affiliates are outside this full-member comparison.

## Founding and start-of-play distinctions

- **Big Ten:** The conference traces its origin to a meeting at Chicago's Palmer House on Jan. 11, 1895; seven institutional representatives formally founded it on Feb. 8, 1896. The production row's 1896 date is consistent with formal founding. Its original institutional name was the Intercollegiate Conference Athletic Association.
- **Big 12:** The conference was founded Feb. 25, 1994, and competition began in 1996–97. The production row stores FoundedYear = 1996, which appears to record competition's beginning, not the founding year. Preserve this distinction for any future metadata correction; this PR does not alter the database.
- **SEC:** The 13-school group reorganized as the SEC on Dec. 8–9, 1932, in Knoxville. The conference began its first full year of operation and crowned its first champions in 1933. The production row's 1932 date represents formation.

## Stored conference colors and evidence

| Conference | Production primary / secondary | Current official evidence reviewed | Audit outcome |
|---|---|---|---|
| Big Ten | #0085CA / #1E1D23 | Official conference materials show the B1G mark in blue and black; the conference identifies a staff owner for its identity guidelines. An accessible, current official conference color specification with exact hex values was not located. | Treat blue/black as an observed mark palette, not a certified exact specification. The stored secondary is near-black, not proof of the official value. |
| Big 12 | #C41230 / #FFFFFF | The 2024 official brand announcement says the refreshed design system incorporates each member school's colors. It is a multicolor school-aware identity, not simply one fixed red/white pair. | Stored pair does not represent the complete current system. Do not label it the conference's full official palette. |
| SEC | #041E42 / #FBCE28 | Official SEC pages and the uniform patch show a consistent navy/gold visual identity, but the public official sources reviewed did not specify current exact digital values. The SEC notes that school uniform patches are school-specific in color. | Navy/gold is a visually supported description; exact hex values remain unverified against an official published specification. |

## Claim-level source ledger

1. **Big Ten official history and current sports structure:** [About the Conference](https://www.bigten.org/sports/2026/7/21/about-big-ten-conference.aspx). Supports Jan. 11, 1895 Palmer House meeting, the 1896 founding meeting, historical development, current 28 sponsored sports, and Rose Bowl affiliation history.
2. **Big Ten 18-school full-member count:** [2026–27 men's basketball opponents](https://bigten.org/news/2026/5/11/big-ten-conference-announces-2026-27-men-s-basketball-opponents-051226-60009.aspx) explicitly covers all 18 schools. The conference's 2025 [“Why is the Big Ten still called the Big Ten?”](https://bigten.org/news/2025/7/10/2025-7-11-blog-why-is-the-big-ten-still-called-the-big-ten-23.aspx) says why its name persisted as membership expanded.
3. **Big Ten first permanent bowl affiliation:** [Official conference history](https://www.bigten.org/sports/2026/7/21/about-big-ten-conference.aspx); 1946 agreement, followed by the 1947 Rose Bowl. The official [2019 football media guide](https://static.bigten.org/custompages/2019%20BIG%20TEN%20FOOTBALL%20MEDIA%20GUIDE.pdf) lists game results.
4. **Big Ten women’s championships:** [Official conference history](https://bigten.org/article/bltd5401bb886795cf2) says presidents endorsed women's program affiliation in 1981 and the first women's conference championships were held that fall.
5. **Big 12 history and current membership:** [Conference history](https://big12sports.com/news/2019/7/31/big-12-conference.aspx) and the [Nov. 10, 2026 commissioner-search announcement](https://big12sports.com/news/2026/11/10/general-big-12-conference-selects-zrg-turnkey-to-assist-in-search-for-next-commissioner.aspx), which lists all 16 current universities.
6. **Big 12 inaugural football season and title game:** [Official 2011 football record book](https://static.big12sports.com/custompages/pdfs/football/2011fb-guide/record-book-c.pdf), [1996 championship history](https://static.big12sports.com/oldsite/photos/sports/m-footbl/auto_pdf/championship_history.pdf), and [official announcement of championship-game return](https://big12sports.com/news/2016/6/3/210995605.aspx).
7. **Big 12 women's basketball:** [Official record archive](https://static.big12sports.com/custompages/pdfs/wbasketball/1516guide/record-a.pdf) lists 1997 regular-season and tournament champions; [2025 TCU championship account](https://big12sports.com/news/2025/3/10/womens-basketball-van-lith-leads-no-8-tcu-to-first-big-12-tournament-title.aspx) supports TCU's first tournament title.
8. **Big 12 refreshed colors:** [Official 2024 brand announcement](https://big12sports.com/news/2024/8/26/general-the-big-12-conference-launches-whats-next-campaign-to-spotlight-expanded-league-and-refreshed-brand.aspx).
9. **SEC history, origin, membership and early championships:** [Official history](https://www.secsports.com/history) and its [2023 history feature](https://www.secsports.com/news/2023/04/sec-history).
10. **SEC first women's championships:** [Official SEC history of women's sports](https://www.secsports.com/news/2022/02/overview-of-womens-sports-in-the-sec).
11. **SEC football championship game:** [Official game history](https://www.secsports.com/fb-championship-history) and [conference history](https://www.secsports.com/history).
12. **SEC uniform color qualification:** [SEC graduate-patch description](https://www.secsports.com/news/2016/10/sec-graduate-patch-recognizes-academic-achievement) says the common patch design is school-specific in color; this is not a conference hex specification.

## Follow-up queue

- Request current, public conference identity guides for exact digital values for Big Ten and SEC, and the full Big 12 2024 palette/specification if a fixed set of UI swatches is needed.
- If the Big 12 database FoundedYear field is intended literally, prepare a separate, reviewed correction from 1996 to 1994; keep competition-start year in its own field or explanatory copy.
- Final integration must use the repository's separately reviewed conference model. This batch does not change page architecture or stored relationships.
- Seek licensed historical Rose Bowl, Big Ten women's championship, Big 12 football/basketball, SEC volleyball and SEC title-game imagery only after the story copy is approved.
