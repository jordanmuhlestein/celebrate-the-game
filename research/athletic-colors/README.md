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
| Colorado | The pilot's two gray values come from a sport-club guide. Varsity applicability needs its own evidence. Keep the existing entry pending the pilot review. |
| BYU | Royal blue has a named university digital value. The pilot's uniform evidence is secondary. Confirm the uniform application against official BYU materials in the pilot review. |
| Army | The existing founder-approved gray and gold reference remains attributed as secondary. A varsity-specific official digital standard would resolve the evidence gap. |
| Houston | Athletics documents Houston Blue as a commemorative competition uniform. Hold the swatch pending an official digital value. [Houston Athletics uniform announcement](https://uhcougars.com/news/2024/11/1/general-houston-blue-announced-as-cougars-celebrate-connection-to-city) |
| Fresno State | Fresno State confirms the Green V is worn by varsity athletes. Hold the swatch pending a defensible public digital specification. [Fresno State official logo guidance](https://marcomm.fresnostate.edu/official-logo.html) |
| North Carolina | Athletics names metallic silver in its 2015 refresh. Verify a published digital representation before adding it. [UNC Athletics brand refresh](https://goheels.com/news/2015/4/21/210037812) |
| Utah | The athletics guide includes grey and gives exact RGB. Confirm a varsity uniform, equipment or mark application before adding the swatch. [Utah Athletics brand guide](https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/utahutes.com/documents/2026/6/5/ATH_2024-25_Branding_Guide.pdf#page=13) |
| Kansas | Athletics calls yellow an official team color while the university groups it with supporting mark colors. The batch keeps the signature blue and crimson pair and names yellow's official team status in the research note. Review the grouping if the primary ribbon is intended to include every officially designated team color. [Kansas Athletics equipment policy](https://kuathletics.com/sports/2024/5/17/policies-and-procedures-703a-equipment-athletic/) |

The remaining school research is open. An empty additions field is a reflection of the current gallery, rather than a finding about uniforms, equipment, or marks.
