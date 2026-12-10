# Athletic colors research

The site baseline is the gallery rollout in PR #177. The registry has 138 school slugs. The gallery draws its signature colors from the story palette where available. The ten-school pilot can override that pair and add colors. Army is the only other existing exception for additional swatches. School cards and school color histories continue to use their existing data paths.

The coverage CSV records every school's existing gallery pair, existing additions, cited source and previous research date. A registry pair is the starting point for athletic verification. The source can describe an institutional palette with no varsity application. An inherited pilot label records existing evidence and signals that its applications and digital values still need review. Blank new research dates indicate pending verification.

## Batch 1

The first five independently verified schools are Arizona, Kansas, Louisiana Tech, North Carolina and Utah. The companion proposed data in `lib/verifiedAthleticColorPalettes.json` records the swatches, source links, use and digital value evidence, classifications and review dates. The first release batch adds six colors across five schools.

- **Primary** — the school's recognizable signature pair, supported by official athletics evidence.
- **Identity support** — a standing color in the varsity identity, equipment, or competition marks.
- **Uniform neutral** — a documented regular competition garment or equipment color.
- **Sport-specific identity** — a standing color tied to a particular varsity team.
- **Alternate**, **throwback**, and **special event** — restricted or context-specific competition uses.

Digital values come from published HEX or exact published RGB. Standard white and black use digital endpoints when official documentation names the colors without assigning another value. When a university guide supplies a digital specification, pair it with independent athletics evidence linking that color to the varsity program. Preserve official print and material references as such. Metallic finishes can have a separately specified digital representation.

## Open evidence and editorial decisions

| School or scope | Evidence and disposition |
| --- | --- |
| Colorado | CU Silver resolved in the final draft. The separate dark-steel-gray uniform still needs a matching digital specification. |
| Army | The existing founder-approved gray and gold reference remains attributed as secondary. A varsity-specific official digital standard would resolve the evidence gap. |
| Houston | Athletics documents Houston Blue as a commemorative competition uniform. Hold the swatch pending an official digital value. [Houston Athletics uniform announcement](https://uhcougars.com/news/2024/11/1/general-houston-blue-announced-as-cougars-celebrate-connection-to-city) |
| Fresno State | Resolved in Batch 13. Fresno State publishes the Green V digital value and documents its use by varsity athletes. [Fresno State official logo guidance](https://marcomm.fresnostate.edu/official-logo.html) |
| North Carolina | Athletics names metallic silver in its 2015 refresh. Verify a published digital representation before adding it. [UNC Athletics brand refresh](https://goheels.com/news/2015/4/21/210037812) |
| Utah | The athletics guide includes grey and gives exact RGB. Confirm a varsity uniform, equipment or mark application before adding the swatch. [Utah Athletics brand guide](https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/utahutes.com/documents/2026/6/5/ATH_2024-25_Branding_Guide.pdf#page=13) |
| Kansas | Athletics calls yellow an official team color while the university groups it with supporting mark colors. The batch keeps the signature blue and crimson pair and names yellow's official team status in the research note. Review the grouping if the primary ribbon is intended to include every officially designated team color. [Kansas Athletics equipment policy](https://kuathletics.com/sports/2024/5/17/policies-and-procedures-703a-equipment-athletic/) |

An empty published additions field reflects the baseline gallery. See the proposed JSON inventory for verified entries and the batch notes for open swatches.

## Batch 2

Arizona State, Baylor, Oklahoma State and TCU add five documented supporting swatches. Arizona State's athletics announcement calls black a third primary color. The signature pair continues to lead the ribbon, with the formal athletics designation recorded in the public note, as with Kansas yellow.

| School | Further evidence or editorial review |
| --- | --- |
| Arizona State | Athletics identifies copper as an accent and documents polished copper on the Desert Ice uniform. A digital value specifically tied to athletics copper is still needed. [Desert Ice uniform announcement](https://thesundevils.com/asu-adidas-unveil-desert-ice-alternate-uniform) |
| Baylor | The football team uses Nike Anthracite. The style guide's Dark Steel Grey has a separate name and specification. Hold both pending evidence of equivalence or an independently specified competition application. [Baylor uniform refresh](https://baylorbears.com/news/2024/5/30/football-fb-unveils-new-uniforms-for-2024) |
| Oklahoma State | The uniform guide lists Orange 021 with a HEX and RGB that differ. The proposed swatch uses the explicitly published HEX. [Oklahoma State uniform guide](https://okstate.com/documents/download/2019/11/20/Branding_Manual_web.pdf#page=41) |
| Texas Tech | The new athletics identity specifies Raider Red #C30020, Ghost White #FFFFFF, and Classic White #F1F0D8. Football quick facts still specify Scarlet PMS 485 C. Verify the uniform transition and the competition application of Classic White before changing the gallery. [New athletics palette](https://texastech.com/sports/2026/5/4/texas-tech-athletics-identity) and [2026 football quick facts](https://texastech.com/documents/download/2026/11/30/2026_Texas_Tech_Game_Notes_-_GM13_-_Utah.pdf#page=12) |

## Batch 3

BYU Athletics confirms royal and navy football helmets, closing the pilot's primary-source gap. The Royal Blue swatch and its existing digital value are retained. Oregon Athletics identifies green and yellow as the school colors and documents white away football uniforms and white baseball jerseys. White joins the proposed Oregon ribbon as a uniform neutral.

Army Athletics confirms black, gold and gray as school colors and names their print specifications. The founder-approved digital values still rely on a separate secondary source. An official digital specification remains open. [Army Athletics rebrand release](https://goarmywestpoint.com/documents/download/2015/4/13/rebrandonesheet.pdf#page=1)

## Batch 4

Eight SEC schools add eleven verified supporting swatches. The public notes distinguish Florida’s military appreciation black uniform, regular road neutrals, Kentucky’s and Texas A&M’s alternatives, Arkansas baseball’s cream, and Missouri’s uniform and equipment accents.

- **Arkansas:** Athletics licensing restricts dark green to baseball and lists anthracite by Pantone. The page supplies no digital values for those two swatches. [Arkansas Athletics licensing](https://arkansasrazorbacks.com/licensing)
- **Georgia:** The manual distinguishes metallic silver from the digital grey swatch. The historic silver britches remain part of the story pending a digital specification for the uniform silver. [Georgia Athletics brand manual](https://georgiadogs.com/documents/download/2026/3/16/GG_BrandManual_online26.pdf#page=14)
- **Kentucky:** The guide supplies a separate metallic silver entry with conflicting RGB and HTML values. Hold the metallic entry pending clarification. [Kentucky Athletics brand guide](https://ukathletics.com/documents/2016/2/5/56b4afd4e4b0df6d856076fa.pdf#page=14)
- **Vanderbilt:** The guide lists a second black and a dark gray. This batch uses the primary athletics black and the documented white uniform neutral. [Vanderbilt Athletics style guide](https://cdn.vanderbilt.edu/vu-sub/wp-content/uploads/sites/276/2025/03/25155751/Vanderbilt-Athletics-Style-Guide_2025.pdf#page=5)

## Batch 5

Auburn, Ole Miss, Penn State, South Carolina, Tennessee and Texas add six supporting swatches. The sources distinguish Tennessee’s Smokey Grey and Dark Mode alternates, Texas volleyball’s documented alternate black, approved athletics mark white at South Carolina, and regular road neutrals at Auburn and Ole Miss.

- **Ole Miss:** Powder blue has documented use across sports. A published digital specification tied to the athletic color remains open. [Ole Miss Athletics uniform guide](https://olemisssports.com/documents/download/2018/11/30/07_ULM_Complete.pdf#page=5)
- **Penn State:** The Lady Lions wore Pink Zone pink in competition. The event release supplies no digital color specification, so the proposed palette uses the verified navy and white. [Penn State Athletics Pink Zone story](https://gopsusports.com/news/2015/02/27/more-than-a-game-the-pink-zone-story)
- **South Carolina:** The licensing sheet limits yellow to the mascot and supplies a print specification. The primary Gamecock mark colors have published digital values. [Gamecocks licensing specifications](https://sc.edu/purchasing/solicitations/documents/USC-RFP-3490-CH-a4.pdf#page=79)
- **Oklahoma:** Athletics distinguishes the traditional phrase “Crimson and Cream” from the evolution to crimson and white. The current university guide reserves cream for print, while an older unit guide gives a digital value. The Unity alternate is named anthracite without a digital value. The gallery remains at baseline pending further source work. [Sooner traditions](https://soonersports.com/sports/2023/10/24/sooner-traditions) · [University color system](https://www.ou.edu/brand/creative-platform/design-system/colors) · [Athletics Unity uniform](https://soonersports.com/news/2022/10/12/ou-football-to-honor-prentice-gautt-wear-unity-uniform-vs-kansas)

## Batch 6

App State, Boise State, East Carolina, Navy, San Diego State, Tulane, UConn and South Florida add twelve verified supporting swatches. The ECU gold swatch uses the apparel and equipment reference from the athletics guide. Navy, San Diego State and Tulane use their athletics-specific reference values. UConn red and South Florida’s SoFlo colors have documented competition applications.

- **App State:** Athletics documents a gray alternate while the university guide lists multiple grey tones. The link between the jersey and a particular digital value remains open. [App State uniforms](https://appstatesports.com/news/2013/6/27/208532661) · [App State digital colors](https://uc.appstate.edu/brand-identity-guide/identity-guide/colors)
- **Boise State:** Football’s gray jersey and reflective gray accents are documented. The available evidence leaves the specific reproduction colors for those materials unresolved. [Boise State alternate uniform](https://broncosports.com/news/2019/8/5/football-black-jerseys-v2-0)
- **UConn:** The brand guide limits the light-blue specialty value to the Husky eyes. This batch records the documented red uniform accent and leaves the logo detail outside the proposed ribbon. [UConn athletics specialty colors](https://brand.uconn.edu/wp-content/uploads/sites/14/2019/11/UCONN-Color-Guidelines.pdf#page=1)

## Batch 7

Seven ACC schools add eleven supporting swatches. Pitt’s approved uniform anthracite uses the newer athletics guide’s digital value. Virginia’s athletics-specific Cavalier Orange takes precedence over the university’s Rotunda Orange for the gallery. Louisville’s yellow is limited to the beak on approved athletics marks.

- **Boston College:** The athletics brand palette lists black and gray. This batch includes white, which has clear uniform evidence. [Boston College Athletics style guide](https://bceagles.com/documents/download/2025/10/16/BC_Athletics_External_Style_Guide_2025.pdf#page=3)
- **Louisville:** The brand manual supplies a metallic silver digital value. Confirm a competition or specific approved mark application before adding it to the ribbon. [Louisville Athletics brand guidelines](https://gocards.com/documents/download/2023/8/8/ATH2023_Brand_Guidelines_Update_072023.pdf#page=5)
- **Virginia:** The licensing guide also lists accent tones used in five-color marks. The proposed gallery uses the signature pair, the white uniform neutral, and the gray identified in Nike’s color standard. [Virginia Athletics licensing guide](https://storage.googleapis.com/virginiasports-com-prod/2020/11/7197f9ab-uva-licensing-brand-book-final.pdf#page=34)

## Batch 8

Seven inherited pilot palettes were independently checked against official sources. This batch retains the existing swatch names and digital values for Air Force, Alabama, Clemson, LSU, Michigan, Notre Dame and Ohio State. The approval sources distinguish mark-only accents, uniform neutrals, and alternates. Ohio State and Clemson document anthracite uniform use. A corresponding athletics digital specification remains open for each. Colorado was revisited in Batch 18 using varsity uniform evidence.

## Batch 9

Eight Big Ten schools add ten supporting swatches. Indiana distinguishes traditional cream from white competition fabric. Maryland identifies all four swatches as official school colors and uses all four in competition. Iowa’s proposed athletics ribbon uses the published HEX from the Hawkeye licensing guide. Its gold RGB and HEX do not match, and the current campus guide gives a different digital gold. The published athletics HEX is used for the licensed mark context. Michigan State’s silver is confirmed in the approved Spartan helmet marks, while metallic alternate colors still need a material-to-digital match.

## Batch 10

Oregon State, Stanford, UCLA, USC, Washington and Washington State add six supporting swatches. UCLA uses the athletics guide’s Westwood Gold. Washington State uses the athletics manual’s Dark Steel Grey and keeps the separately named anthracite uniform color open pending a digital specification tied to it. USC uses the style guide’s published Cardinal HEX, which differs from its accompanying RGB. Cal remains open because the current campus blue and earlier athletics references differ, and the gray uniform announcement supplies no exact digital value.

## Batch 11

Eight schools add eleven supporting swatches. Utah State’s pewter is an official school color with documented uniform use. North Texas black is documented in 2026 football uniforms. Flying Worm lime is excluded from the ribbon because its confirmed competition example is a heritage uniform. Tulsa red and black are limited to approved mark details in this audit. SMU and UTSA use their athletics-specific digital values.

## Batch 12

Seven schools add eight supporting swatches. Duke uses the Royal Blue that its brand guide explicitly ties to athletics. Georgia Tech uses the current published Tech Navy. West Virginia’s regular uniform rotation supports white, and the licensing page supplies the digital values for gold and blue. Its pictured gray jersey remains open pending a matching digital specification. Virginia Tech’s historic cadet-inspired black uniform is kept out of the proposed ribbon under the throwback exclusion.

## Batch 13

Nine schools add twelve verified supporting swatches. Fresno State’s official guide resolves the Green V hold with a published competition-mark HEX. Nevada uses the Mountain West’s athletics-specific digital Blue and Silver. Hawaiʻi documents silver pants, while the available conference guide supplies digital values for its green and white only. The New Mexico football program’s 1970s turquoise replica stays outside the proposed gallery under the throwback exclusion.

## Batch 14

Nine MAC schools add nine supporting swatches. Central Michigan and Ohio use athletics-specific digital colors. Buffalo football supports black as an alternate. The black details in the Ball State, Miami and Ohio marks are recorded as athletics identity support. Akron’s approved digital treatment is recorded in the closeout below. Eastern Michigan’s documented gray uniform remains open pending a confirmed digital value for the uniform color.

## Batch 15

Ten regional schools have verified entries. James Madison’s athletics guide supplies the approved alternate application for black and gray. Its printed gold RGB differs from the guide’s explicit HTML value, which is used here. Southern Miss uses the athletics-specific gold and black values. Georgia Southern’s gold remains open pending a digital match to the secondary athletics specification. Troy’s published athletics color references use different silver Pantone designations, so its digital silver remains open.

## Batch 16

Twelve schools add one verified supporting swatch each. The batch distinguishes Charlotte’s Niner Gold, supporting mark white, uniform white and documented black alternates. Houston Blue remains documented as a competition color with its exact digital specification open. FIU’s Vice uniforms and Liberty’s Athletic Gray remain open pending published digital matches for the competition colors.

## Batch 17

Ten schools receive verified entries. The proposed Marshall ribbon identifies black as an event color for the annual tribute to the 75. Northwestern’s Gothic alternate establishes black competition use, while its historical gold remains outside the proposed ribbon. Syracuse retains its practical orange and blue uniform pairing and identifies orange as the official color in the note. Troy’s silver remains documented without a verified digital equivalent.

## Batch 18 and coverage closeout

All 138 schools now have a review date. The inventory contains 136 verified school palettes and Akron’s founder-approved gold display approximation. Army retains its existing gallery data while the digital specification gap below remains open. A verified school can still have individual candidate colors held for better evidence.

| School | Last-round evidence and disposition |
| --- | --- |
| Akron | Athletics identifies blue PMS 282, gold PMS 4525, and white. Akron publishes blue `#041E42`. The founder approved using Colorado’s published `#CFB87C` for Pantone 4525 C as a display approximation for Akron’s gold. [Athletics color guide](https://gozips.com/documents/download/2022/5/9/AKRON_Athletics_StyleGuide_V1.pdf#page=5) · [University color palette](https://www.uakron.edu/im/resources/brand/Uakron2024BrandingGuidelines.pdf#page=20) · [Colorado digital reference](https://www.cu.edu/node/38335) |
| Army | Athletics confirms black, gold and gray as school colors and white in the primary brand palette. The official release gives Pantone 467 C and Cool Gray 5 C, while the existing digital gold and gray remain explicitly attributed to the founder-approved secondary source. Leave that attribution and gallery intact. [Army West Point licensing specifications](https://goarmywestpoint.com/documents/download/2015/4/13/rebrandonesheet.pdf#page=1) · [Athletics primary palette](https://goarmywestpoint.com/news/2015/4/13/Army_West_Point_Athletics_Unveils_Brand_Identity) |
| Cal | Cal Athletics specifies blue PMS 282 and gold PMS 123. The proposal uses the alumni guide’s corresponding digital values. The campus guide uses a newer blue for institutional use. Basketball gray remains outside the proposed ribbon while its digital value is unresolved. [Cal Athletics media information](https://calbears.com/sports/2013/8/14/209136161) · [Cal Alumni color palette](https://alumni.berkeley.edu/about-us/brand/color/) |
| Colorado | The varsity NIL guide gives CU Silver the explicit HEX `#A2A4A3`, which matches the campus guide for Pantone 422 C. The NIL guide’s RGB conflicts with its HEX, so the matching published HEX is used. Football records document silver equipment and a distinct dark-steel-gray alternate. The dark-gray swatch stays on hold pending a matching athletics digital specification. [Colorado Athletics NIL guide](https://cubuffs.com/documents/download/2022/1/28/CU_NIL_Brand_Guidelines.pdf#page=1) · [Football uniform announcement](https://cubuffs.com/news/2015/5/1/210064094) |
| Eastern Michigan | Official green and white digital values are verified. The team wore gray in competition, and the available evidence does not identify the exact digital uniform gray. [Athletics uniform report](https://emueagles.com/news/2023/11/21/football-eagles-rush-for-226-yards-in-24-11-win-against-buffalo) |
| Oklahoma | White is documented on road uniforms and approved athletics marks. Cream stays in the traditional color story. Current digital guidance reserves it for print. The anthracite Unity color remains open pending a competition-specific digital match. [Sooner traditions](https://soonersports.com/sports/2023/10/24/sooner-traditions) · [University digital colors](https://www.ou.edu/brand/creative-platform/design-system/colors) |
| Texas Tech | The new athletics identity supplies Raider Red and Ghost White values. Athletics confirms the new marks were scheduled for 2026–27 uniforms. Football quick facts retain Scarlet PMS 485 C for the team context. The proposed swatch represents the updated digital mark identity. Classic White is still held pending an exact approved competition application. [Updated digital athletics colors](https://texastech.com/sports/2026/5/4/texas-tech-athletics-identity) · [Uniform transition announcement](https://texastech.com/news/2025/10/7/general-tech-athletics-introduces-modernized-double-t-additional-marks) |
