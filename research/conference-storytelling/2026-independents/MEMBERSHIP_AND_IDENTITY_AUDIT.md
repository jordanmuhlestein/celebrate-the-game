# FBS Independents — Membership and identity audit

**Research date:** December 4, 2026  
**Scope:** 2026 FBS football classification and read-only production data inspection. No database writes were performed.

## Current category

The NCAA's 2026 FBS standings list two schools under “FBS Independent”:

- University of Notre Dame
- University of Connecticut (UConn)

Source: [NCAA FBS standings](https://www.ncaa.com/standings/football/fbs), updated Nov. 28, 2026. This is a football classification for this season, not a conference membership roster.

## What the category does and does not mean

- The two programs have no shared football conference schedule, standings table, conference championship or common conference history.
- Notre Dame joined the ACC for most sports in 2013, while football remained independent and entered a scheduling agreement with ACC programs. Notre Dame played the 2020 football season as an ACC member during the pandemic-affected season, then resumed independent status.
- UConn football returned to FBS independence in 2020. Other UConn teams returned to the Big East; the school's football history includes an earlier independent period, Big East membership and American Athletic Conference membership.
- Do not assign a joint color system, shared logo, conference founding date, conference champions, affiliate list or common tradition to the category.

## Production database comparison

Read-only query of public.schools and public.conferences found:

| School | Slug | Stored ConferenceID | Stored conference label | Stored conference colors |
|---|---|---:|---|---|
| University of Connecticut | uconn | 11 | FBS Independent | #006296 / #FFFFFF |
| University of Notre Dame | notre-dame | 11 | FBS Independent | #006296 / #FFFFFF |

This record is convenient for grouping but gives the category a shared conference-shaped palette. The colors are not supported as common official colors by the sources reviewed and should not be presented as such. The pages should use each institution's own approved identity in school-specific contexts. Whether to retain a shared database row for navigation, change the model, or suppress its color swatches requires a separate implementation review. This package makes no schema or production-data change.

## Claim-level source ledger

1. **Current independent classification:** [NCAA 2026 FBS standings](https://www.ncaa.com/standings/football/fbs).
2. **Notre Dame origins:** [Notre Dame's account of its first football game](https://fightingirish.com/news/2013/08/26/1913-the-program-changer), reporting that football began Nov. 23, 1887, when Michigan came to campus to introduce the game.
3. **Notre Dame and the ACC:** [Notre Dame's 2013 ACC announcement](https://fightingirish.com/news/2013/03/12/notre-dame-to-join-the-atlantic-coast-conference-in-2013-14-season) says most sports would join and football would remain independent; [the 2020 season retrospective](https://fightingirish.com/news/2020/12/14/2-irish-take-on-first-acc-championship-game-in-program-history) explains that football's one-year ACC membership was an exception.
4. **Notre Dame 2026 schedule:** [Official 2026 schedule announcement](https://fightingirish.com/news/2026/01/23/irish-announce-2026-football-schedule) lists opponents from several conferences and independent scheduling partners.
5. **UConn first independent period and Big East transition:** [UConn's 2003 preview](https://uconnhuskies.com/news/2003/11/3/football_faces_rutgers) states that after four independent seasons UConn would join the Big East football conference in 2004. [Official 2004 schedule announcement](https://uconnhuskies.com/news/2004/3/16/uconn_announces_2004_football_schedule).
6. **UConn's 2003 season:** [Official 2004 season review](https://uconnhuskies.com/news/2005/2/18/2004_Year_In_Review) says the 2003 team went 9-3 but as an independent could not secure a bowl berth.
7. **UConn's return to independence:** [Message to fans in April 2020](https://uconnhuskies.com/news/2020/4/24/a-message-to-uconn-football-fans) distinguishes the football program's independence from the return of other sports to the Big East. UConn officially rejoined the Big East on July 1, 2020 ([announcement](https://uconnhuskies.com/news/2020/6/30/general-huskies-return-home-to-the-big-east)). The football program canceled its 2020 season because of COVID-19 risks ([announcement](https://uconnhuskies.com/news/2020/8/5/uconn-football-announces-cancellation-of-2020-season-due-to-risks-associated-with-covid-19)); it returned to the field as an independent in 2021 ([camp-opening release](https://uconnhuskies.com/news/2021/7/29/uconn-football-is-back-as-team-begins-camp)). The [2026 season preview](https://uconnhuskies.com/news/2026/9/2/football-huskies-kick-off-2026-saturday-against-lafayette) calls 2026 the sixth season competing as an FBS Independent.
8. **UConn's longer division timeline:** [UConn's official athletics history](https://uconnhuskies.com/sports/2018/6/12/trads-history-uconn-athletics-html) and [football record book](https://uconnhuskies.com/documents/download/2024/8/30/2024_UConn_Record_Book___History.pdf).

## Follow-up queue

- Decide whether the app's conference-shaped record should remain as an internal category or be replaced by a separate category type.
- Until then, suppress shared conference color bars and conference-level color metadata on the FBS Independents page. Do not substitute Notre Dame's or UConn's school colors for a supposed category palette.
- If current CFP access is discussed, reopen NCAA rules and Notre Dame/UConn eligibility separately; independent status does not give both schools identical postseason pathways.
- Seek separately licensed Notre Dame and UConn imagery. Avoid presenting the schools as co-members or suggesting a shared home, rivalry or event.
