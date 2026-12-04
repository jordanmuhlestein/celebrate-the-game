# Current Membership and Conference Color Audit

**As of:** Dec. 4, 2026. This is a research finding only; production data has not been changed.

## Database findings

Read-only inspection of the production `Conferences` and related school assignments found:

| Conference | Current official scope | Production directory state observed | Finding |
|---|---|---|---|
| Conference USA | 10 full members for 2026 competition; selected-sport affiliates | 12 schools assigned | Louisiana Tech and UTEP are incorrectly included as full conference assignments. Louisiana Tech settled its CUSA dispute and is listed by the Sun Belt as a 2026 member; UTEP is a CUSA beach-volleyball affiliate, not a full member. |
| Mid-American Conference | 12 full members; selected-sport affiliates | 14 schools assigned | NIU and Sacramento State are stale school-to-conference assignments. NIU left after the 2025 season for other conferences across its programs; Sacramento State is a sport affiliate, not a full member. |
| Sun Belt Conference | 14 full members beginning July 1, 2026 | 13 schools assigned | Louisiana Tech is missing from the Sun Belt assignment. |

These corrections should be planned as a separate data task with a row-by-row reconciliation. The conference profile and any membership display should distinguish full membership, sport sponsorship, affiliate participation, and historical membership. The available evidence does not establish that all affiliate relationships should appear in the primary conference directory.

## Conference USA

- Official 2026 member roster: [Members 2026](https://conferenceusa.com/sports/2023/6/22/members_2025.aspx). It lists Delaware, FIU, Jacksonville State, Kennesaw State, Liberty, Middle Tennessee, Missouri State, New Mexico State, Sam Houston and WKU as league members. It separately labels sport affiliates.
- CUSA’s current membership spotlight corroborates the 10-member list and describes beach-volleyball and bowling affiliates: [CUSA Membership Spotlight](https://conferenceusa.com/sports/2025/7/16/members_spotlight.aspx).
- 2026 football schedule release also identifies the 10-team football alignment: [Revised 2026 Football Schedule](https://conferenceusa.com/news/2026/4/29/fb-cusa-releases-revised-2026-football-schedule.aspx).
- The official history records formation on April 24, 1995, in Chicago, identifies Mike Slive as the first commissioner, and lists 12 charter members: [Membership Timeline](https://conferenceusa.com/sports/2023/6/20/membership_timeline.aspx).
- The current 2023 brand guide documents the official core and accent colors: [CUSA Brand Book 2023–24 (PDF)](https://conferenceusa.com/documents/2023/6/22/CUSA_Brand_ID_Guide_2023_6_22.pdf?id=31919). The core colors shown are CUSA Black Navy `#00263A`, CUSA Gray `#BFCED6`, and white `#FFFFFF`; accent colors are red `#E40046`, blue `#00B5E2`, and green `#A7D500`. Production database values `#003865` and `#75787B` do not match this guide and appear stale.
- Roster scope note: the roster lists Tulane for both beach volleyball and bowling, five beach-volleyball affiliate entries and nine bowling affiliate entries. UTEP appears only as a beach-volleyball affiliate in the roster, despite its former full membership and current CUSA legacy.

## Mid-American Conference

- Current full membership is Akron, Ball State, Bowling Green, Buffalo, Central Michigan, Eastern Michigan, Kent State, UMass, Miami, Ohio, Toledo and Western Michigan. The MAC's June 2026 announcement lists those 12 full members. NIU ended MAC competition after the 2025 season and moved its programs into other conferences in 2026–27. Sources: [current full-member list](https://getsomemaction.com/news/2026/6/23/drake-nebraska-omaha-to-join-mac-as-affiliate-members-in-mens-tennis.aspx), [NIU athletics transition](https://niuhuskies.com/news/2026/7/1/baseball-niu-athletics-enters-new-era.aspx).
- Sacramento State is a five-year football-only affiliate beginning July 1, 2026, and joins women’s rowing for the 2027 season. Drake, Omaha and UIC compete as men’s tennis affiliates in 2026–27. Sources: [football affiliate announcement](https://getsomemaction.com/news/2026/6/29/sacramento-state-officially-joins-mac-as-football-affiliate-member.aspx), [women’s rowing announcement](https://getsomemaction.com/news/2026/9/23/general-sacramento-state-to-join-mac-as-affiliate-member-in-womens-rowing.aspx), [men’s tennis affiliate announcement](https://getsomemaction.com/news/2026/6/23/drake-nebraska-omaha-to-join-mac-as-affiliate-members-in-mens-tennis.aspx).
- The official MAC affiliate directory provides the wider current sport list: [Affiliate Members](https://getsomemaction.com/sports/2014/6/28/GEN_0628142517.aspx?path=football).
- The official MAC history identifies the Feb. 24, 1946 founding in Columbus, Ohio, by Ohio, Butler, Cincinnati, Wayne State and Western Reserve. [History of the MAC](https://getsomemaction.com/sports/2014/5/29/MACHistory.aspx?path=general).
- A 2006 MAC style-guide page specifies green PMS 349 and red PMS 185, while historical current-era MAC records show a green/navy/white/gray logo palette. Neither establishes the current full digital/print brand standard. Sources: [MAC Style Guide (legacy)](https://getsomemaction.com/news/2006/6/29/GEN_120548.aspx?path=general), [2013–14 MAC men’s basketball record book (PDF)](https://static.getsomemaction.com/custompages/recordbook/2013-14MBBRecordBook.pdf). Production values green `#00A160` and navy `#0D2647` are plausible visual choices, but this audit cannot certify them as official current brand specifications. The trailing space in the stored green value should also be removed during a later data-cleanup review if the color is retained.

## Sun Belt Conference

- The July 1, 2026 official welcome release lists 14 members after Louisiana Tech’s return: App State, Arkansas State, Coastal Carolina, Georgia Southern, Georgia State, James Madison, Louisiana, ULM, Louisiana Tech, Marshall, Old Dominion, South Alabama, Southern Miss and Troy. [Sun Belt officially welcomes Louisiana Tech](https://sunbeltsports.org/news/2026/7/1/general-sun-belt-officially-welcomes-louisiana-tech.aspx).
- The 2026 football schedule independently presents its east and west divisions and describes 14 member institutions across nine contiguous states: [Sun Belt Announces 2026 Football Schedule](https://sunbeltsports.org/news/2026/3/13/sun-belt-announces-2026-football-schedule.aspx).
- The conference’s 2020 brand relaunch describes the refreshed navy-and-gold palette and sunrise-inspired graphic system, but the accessible launch page does not provide exact digital color values: [Sun Belt unveils new brand identity](https://sunbeltsports.org/news/2020/5/13/general-sun-belt-unveils-new-brand-identity.aspx). Production values gold `#F6A800` and navy `#0A2240` therefore remain unverified against a current official color specification.
- Sport-count discrepancy: the July 2026 welcome release says the Sun Belt currently sponsors 19 NCAA sports. An older About page says 20; use the newer dated release and do not repeat the older count as current.
- The current official 2026 member list names full members. This review did not locate a complete, up-to-date official associate-member roster, so it does not conclude that the conference has no affiliates.

## Source and reconciliation caveats

The official sources above are best for current conference reporting. Some old official history pages contain stale present-tense details. A later integration should preserve source dates, avoid mixing historical participants into current member lists, and make any production database edits only after a separately reviewed change plan.
