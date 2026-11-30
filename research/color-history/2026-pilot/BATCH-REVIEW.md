# FBS color-history pilot | Batch review

**Reviewed November 30, 2026** · Research drafts for owner editorial review. Each school has a dossier, publication brief, article and separate source audit. The audits were second passes by the same researcher, with source sections reopened and corrections applied before the final read. A separate human or agent reviewer was not used.

## Results in assignment order

Source counts are numbered ledger entries investigated and unique URLs cited in the revised article. Ledger entries may share a publisher, use different sections of one document, or record inaccessible evidence. They are not counts of independent witnesses.

| School and files | Stage | Ledger / article URLs | Finding and priority correction | Open evidence |
|---|---|---:|---|---|
| [Clemson](clemson/research-dossier.md) · [Brief](clemson/publication-brief.md) · [Draft](clemson/article-draft.md) · [Audit](clemson/independent-review.md) | Researched, drafted, audited, revised | 10 / 7 | Orange and Regalia agree across current published guidance. The family handbook and Athletics history differ on the first team’s colors. The draft credits Riggs as coach and limits the origin accounts to attributed recollections. | 1896 game uniforms, diploma ribbons, 1899 adoption claim, early yearbook and hood facsimile pages, any textile-school records for the Neely story. |
| [Florida State](florida-state/research-dossier.md) · [Brief](florida-state/publication-brief.md) · [Draft](florida-state/article-draft.md) · [Audit](florida-state/independent-review.md) | Researched, drafted, audited, revised | 11 / 8 | The Color Rush makes the women’s college central to the story. An Athletics date of Oct. 18, 1947 applies to a modern football uniform milestone. The disputed scope and timing of early crimson stay attributed. | Nelson scrapbook leaf, inaugural *Talisman*, early *Flambeau* shorthand and 1947 coverage, dates of the early championships and exact timing of the red/crimson decision. |
| [Duke](duke/research-dossier.md) · [Brief](duke/publication-brief.md) · [Draft](duke/article-draft.md) · [Audit](duke/independent-review.md) | Researched, drafted, audited, revised | 10 / 6 | An Oct. 4, 1922 student newspaper front page attests to Blue Devils. The doctoral gown committee began in 1961 and the Executive Committee approved Prussian blue in 1965. Academic Navy and Athletics Royal serve distinct modern uses. | Primary April 1889 cheer page, circa-1910 songs, full 1965 memorandum and minutes, Yale/Crowell motivation and origin of white. |
| [Boston College](boston-college/research-dossier.md) · [Brief](boston-college/publication-brief.md) · [Draft](boston-college/article-draft.md) · [Audit](boston-college/independent-review.md) | Researched, drafted, audited, revised | 12 / 8 | The banner is an attributed origin account. The 1998 SuperFan letter and game connect color with participation. The article gives Athletics-only digital values and leaves the claimed Papal origin out. | Original adoption record, banner history and makers, cited historical *Heights* retrospective, original SuperFan letter page, university-wide digital palette behind campus authentication. |

The revisions bound each draft to the strength of the evidence. The uncertain claims above remain open. The four drafts can move to owner editorial review with their present attributions and scope. None has publication approval.

## Quality rubric

| Criterion | Evidence |
|---|---|
| Accuracy | The Clemson sources disagree about the first team’s colors and the prose says so. Florida State distinguishes a school identity from a football uniform debut. Duke separates the 1961 committee from the 1965 vote. Boston College’s digital swatches are Athletics-specific. |
| Source traceability | Each dossier gives links, dates, locators and paraphrases by claim. Each audit ties individual draft claims to the corresponding ledger IDs. Duke’s 1922 headline has a page ID, and Boston College’s student letter has a volume, issue and page through the reproduced excerpt. |
| Writing | Each opening has a sourced object or action: a uniform change, fishing poles on a roof, commencement sleeves, a sewn banner. The drafts speak to a visitor and keep results and rankings out of the narrative. |
| Completeness | Four packets contain all four required files. Each dossier tracks more than five leads. Restricted, incomplete and unlocated sources have claim-specific follow-up recorded. |
| School distinctiveness | Clemson’s Friday wear, Florida State’s class-year rivalry, Duke’s doctoral robe committee and Boston College’s SuperFan letter each supply a different reason for a color to matter. |
| Cultural sensitivity | Florida State’s women’s college students have agency in the story. The dossier keeps Seminole Heritage use within its documented context and calls for the Seminole Tribe of Florida’s own sources for expanded treatment. Boston College’s Jesuit context is retained with no unsupported claim about Papal symbolism. Named opponents appear in their documented roles. |

## Scaling decision

**Recommend a 10–15-school wave in checkpoints of four or five, after owner review of this pilot.** Use the first checkpoint to test whether the archival access problems are isolated or repeatable. Gather period material and complete the ledger before drafting. Keep the primary-source request list with every packet so unanswered origin questions can move through library channels without holding up unrelated schools. Where the origin record stays out of reach, anchor the draft in an independently checkable later episode and mark the early story with the appropriate attribution. Give the owner a brief review queue for rows marked Disputed, Unsupported or Inaccessible that affect the article’s thesis.

Rechecked the branch inventory: 30 modules in `lib/colorStories/` and 34 entries in `lib/schoolColorStories.tsx`, including inline BYU, Arizona State, Arizona and Utah. None of these four pilot schools appears in the registry or the verified palette file. Reviewed Baylor and Minnesota as representative implementations and checked `lib/schoolColorPresentation.ts` for the source-linked profile/story split and its stored-record fallback. The assignment’s 138 school rows would leave 104 without a registered story at this baseline. Refresh the school count and registry before allocating the next wave.

## Continuation

1. For Clemson, request early commencement and first-team records from Clemson Libraries Special Collections. Start with Series 509 for the 1899–1900 *Clemson College Chronicle* and 1901 *Clemsonian*.
2. For Florida State, ask Heritage & University Archives for Nelson’s Color Rush scrapbook leaf and the inaugural *Talisman*. Use the `fsu_flambeau` identifier to target campus color references and the October 1947 Stetson coverage.
3. For Duke, request *Trinity Archive* vol. II, no. 7, p. 137 and the January 8 and September 23, 1965 academic gown papers. The Archives citations in D2 give the request metadata.
4. For Boston College, ask Burns Library about *Stylus* 1883–86, its later “Reminiscences” columns, and *The Heights* Oct. 5, 1998, vol. 79, no. 22, p. 14. Ask NEC Archives for independently attributable banner evidence. Request the current university colors table through Boston College University Communications.
5. Log new primary evidence by claim. Reopen the affected draft and audit together. Seek owner approval before TSX implementation, merge or publication.
