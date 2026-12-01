# Celebrate The Game — Wave 4: 24-School Color History Research (Work Assignment)

**Status:** Ready for a new ChatGPT Work session. **Research only: no publication, code deployment or database edits.**  
**Research branch:** `work/fbs-colors-wave4-24-2026-12-01` (create safely as described below).  
**Editorial standard:** [Founder-approved CTG voice and visual guide](https://github.com/jordanmuhlestein/celebrate-the-game/blob/feature/ctg-sec-colors-publication-2026-12-01/docs/editorial/CTG_EDITORIAL_VOICE_AND_VISUAL_STANDARD.md). Once PR #17 merges, use `main/docs/editorial/CTG_EDITORIAL_VOICE_AND_VISUAL_STANDARD.md` as authoritative.  
**Completed precedent:** [SEC Wave 3 evidence index](https://github.com/jordanmuhlestein/celebrate-the-game/blob/feature/ctg-sec-colors-publication-2026-12-01/research/color-history/2026-wave3-sec/WAVE-SUMMARY.md).

## Mission and editorial ethos

**"Cheer for your team. Respect your opponent. Celebrate the game."**

Research distinct, accurately sourced, affectionate, 300–500-word *The Colors We Wear* articles that help even rival fans recognize the humanity, challenge, joy, sacrifice, aspirations and traditions behind another institution. Original writing, genuine archival detail, natural AP-style attribution, gentle humor and delightful discoveries; family-safe for ten-year-olds, substantive for adults. No anti-rivalry stories, fabricated scenes, rote marketing blurbs or unqualified origin legends. Keep optional visual leads and rights records, do not download or publish uncleared images.

## The 24 schools — four checkpoints of six

### Checkpoint A — Finish Power-conference and independent gaps
1. **University of Arkansas** — Fayetteville, Arkansas (SEC)
2. **University of Oklahoma** — Norman, Oklahoma (SEC)
3. **University of Texas at Austin** — Austin, Texas (SEC)
4. **Texas A&M University** — College Station, Texas (SEC)
5. **Southern Methodist University (SMU)** — Dallas, Texas (ACC football)
6. **University of Notre Dame** — Notre Dame, Indiana (independent football; ACC in other sports)

### Checkpoint B — Six additional 2026 Pac-12 football members
7. **Boise State University** — Boise, Idaho
8. **Colorado State University** — Fort Collins, Colorado
9. **California State University, Fresno (Fresno State)** — Fresno, California
10. **San Diego State University** — San Diego, California
11. **Utah State University** — Logan, Utah
12. **Texas State University** — San Marcos, Texas

**Avoid duplication:** Oregon State and Washington State were already covered in Wave 2. This checkpoint completes the other six football members; Gonzaga is a full Pac-12 member but does not sponsor football.

### Checkpoint C — 2026 Mountain West football, first six
13. **U.S. Air Force Academy** — Colorado Springs, Colorado
14. **University of Hawaiʻi at Mānoa** — Honolulu, Hawaii
15. **University of Nevada, Reno** — Reno, Nevada
16. **University of New Mexico** — Albuquerque, New Mexico
17. **Northern Illinois University** — DeKalb, Illinois (2026 football-only MW)
18. **North Dakota State University** — Fargo, North Dakota (2026 football-only MW, newly FBS)

### Checkpoint D — Four Mountain West football members plus two remaining FBS
19. **San José State University** — San José, California
20. **University of Nevada, Las Vegas (UNLV)** — Las Vegas, Nevada
21. **University of Texas at El Paso (UTEP)** — El Paso, Texas
22. **University of Wyoming** — Laramie, Wyoming
23. **University of Connecticut (UConn)** — Storrs, Connecticut (independent football)
24. **University of Memphis** — Memphis, Tennessee (American Conference)

These are **institutional identities**, not merely football teams. Review campus/university brand standards and Athletics specifications distinctly and research meaningful history across sports. Note school names and distinct campuses, and check 2026 conference affiliation using primary conference sources before describing it.

Official 2026 conference references:
- [Pac-12: July 1, 2026 membership](https://pac-12.com/news/2026/6/30/general-the-new-pac-12-conference-officially-launches-with-the-addition-of-seven-full-time-members.aspx)
- [Mountain West 2026 football members](https://themw.com/news/2026/03/09/mw-announces-2026-football-schedule/)
- [North Dakota State's 2026 FBS entry announcement](https://www.ndsu.edu/news/2026-02-09-ndsu-joining-mountain-west-conference)
- [ACC history including SMU / Notre Dame](https://theacc.com/sports/2026/1/30/GEN_0130265701.aspx)

## Mandatory safety before any research push

1. Inspect `main`, active branches, existing `vercel.json` and preview rules, remote and clean worktree.
2. **Build a commit containing an exact `git.deploymentEnabled` rule disabling only the new Wave 4 branch before publishing that branch or pushing its research.** Keep all existing suppression rules; do not overwrite them. Verify the syntax against Vercel docs.
3. Use dedicated branch `work/fbs-colors-wave4-24-2026-12-01`. Never push to `main`; do not merge or deploy.
4. The branch may add only research Markdown and necessary deployment-suppression configuration. No application code, environment files, secrets, images, binaries, Supabase changes or paid services.
5. Verify the branch created **zero hosted Vercel deployments** after the first push and every checkpoint. If suppression cannot be verified, stop before further pushes.
6. Never alter Production or Preview environment variables, existing hosted deployments, or GitHub protections.
7. Run changed-file inventory and credential-pattern scan before each push.

## Research output per school (five Markdown files, 120 in total)

Create `research/color-history/2026-wave4-24/<school-slug>/` containing:

1. `research-dossier.md`: Evidence ledger with publication date, page/locator, actual observed text/photograph and limits; original documents, institutional history, rival sources, color choices, campus/Athletics values, alternate shades; URLs and unresolved archive/rights leads.
2. `publication-brief.md`: Original narrative premise, opening object/person/setting, 3–5 strong scenes, audience value and historical boundaries; 300–500-word target.
3. `article-draft.md`: Original **300–500-word** publishable candidate with natural inline primary/institutional citations; not a 700-word report.
4. `self-review.md`: Audit against all 12 editorial quality gates; word count and source verification specifics.
5. `independent-editorial-audit.md`: Different reviewer independently reopens principal sources and checks claims, chronology, quotes, color values and unresolved ambiguity; record corrections and source-access limitations candidly.

Also create `CHECKPOINT-A.md`, `-B.md`, `-C.md`, `-D.md`, and `WAVE-SUMMARY.md`, with provenance, short editorial synopsis, correction ledger, image rights, remaining archival queue, review status and commits. **Expected at least 125 Markdown files**, depending on source addenda.

## Quality rules

- Contemporary source over later folklore for assertions about chronology; label retrospective traditions, missing documents and disputes.
- Modern digital hex codes do not establish historical fabric, dye or print color.
- Do not confuse university and Athletics color standards, or school brands sharing similar names; document the authority and scope.
- Every claim to originality and verification must be supported by source locators and actual inspection; do not claim you examined a page when you only saw a search excerpt.
- Include people, emotion, humor, surprise, place and distinctive traditions without inventing motivation or unsourced scenes.
- The article should be delightful and accessible to a rival fan and a ten-year-old.
- Do not add images without documented publication rights.
- **Six schools per checkpoint**. Finish research, self-review and independent audit for those six; push safely and create an auditable checkpoint before beginning the next six.
- For newly FBS North Dakota State, honor its earlier FCS legacy rather than suggesting it did not have meaningful athletic history before 2026.
- Do not assume school colors originally came from football; other sports, academic rituals and student organizations can be sources.
- Do not run in the background outside Work's supported handoff; report progress within the Work assignment.

## Final acceptance

At the end of Checkpoint D: verify **all 24 dossiers, publication briefs, 300–500-word drafts, self-reviews and independent audits**, source link inventory, quality checks, safe Git scope, all commits and no Vercel deployment. Provide user a readable 24-row summary and a candid priority list of outstanding archival/rights questions. **Research is ready for a separate publication implementation and owner sign-off; do not publish code from this Work session.**
