# Celebrate The Game — Brand & School Profile Design Blueprint

**Version:** 1.0
**Decision date:** November 27, 2026
**Status:** Creative direction approved; implementation, final data, photo rights and accessibility validation outstanding.
**Source:** Design decisions documented in the project's saved ChatGPT Page, *Celebrate The Game — Brand & School Profile Design Blueprint (Nov 2026)*.

> **Important:** The reference PNGs in `references/` are **AI-generated concept art**, not authentic photographs or verified university marks. They are for private design review and implementation guidance only. **Do not place them on the public website or publish them as factual images.**

## Mission and design standard

**Mission:** Transform the culture of sports fandom by helping fans discover, understand, and appreciate what makes every school special, so that every game offers something worth celebrating, regardless of the outcome.

**Motto:** *Cheer for your team. Respect your opponent. Celebrate the game.*

**Nonnegotiable experience:** A fan should recognize and love their own school in the presentation. A visitor supporting another school should feel welcome and discover something worth appreciating. Every school deserves to be celebrated; every fan deserves to feel welcome.

**Emotional hierarchy:** Warm hospitality first; timeless collegiate heritage second; joyful celebration third. Professional and approachable, not aggressive, intimidating or promotional. CTG is an independent editorial guide, not an athletic department or scoreboard website.

## Approved brand and logo direction

- **Primary identity:** the full-name **CELEBRATE THE GAME** collegiate wordmark; introduce the full name to build recognition rather than leading with the unfamiliar `C the G` abbreviation.
- **Lettering:** thick, substantial collegiate/varsity block letterforms. `CELEBRATE` has a **subtle/low arch**. `GAME` carries approximately equal visual importance. `THE` is small and centered between them.
- **Central detail:** two **solid, true triangular pennants facing outward away from THE**. Each has a short distinct vertical bar at its inner edge, suggesting a pole without any extension above or below. The vertical bars help frame and give weight to THE.
- **Preferred color treatment:** teal letters and short pennant bars, brass pennant triangles, ivory background.
- Do not add sparkles, laurels, trumpets, full flagpoles, an integrated large pennant or miscellaneous decoration to the primary wordmark.
- **Secondary identity (later):** a standalone CTG triangular pennant and/or C the G monogram for secondary or merchandise uses. Neither replaces the full-name public-facing brand yet.
- The design must work without a companion symbol. The black-and-white vector master is in `vector-kit/`; **the final colored vector master and optical clean-up have not yet been completed**. Use the supplied selected black-and-white wordmark and references as design anchors; do not invent a new logo.

## Preferred brand colors (working values)

| Token / role | Hex | Use and meaning |
|---|---|---|
| `--ctg-heritage-teal` | `#234448` | Logo lettering, THE, pennant pole bars, CTG headers and structural elements; enduring, welcoming collegiate identity |
| `--ctg-warm-ivory` | `#F4F0E6` | Dominant site background and breathing room; warmth, hospitality, approachability |
| `--ctg-celebratory-brass` | `#D5A14A` | Solid pennant triangles and selective highlights; joyful celebrations, tradition |

**Usage principles:** Ivory should dominate page surface area; teal organizes the experience; brass is deliberately selective. School colors must be represented faithfully rather than shifted to coordinate with the CTG palette. The slight resemblance to Coastal Carolina's teal is acceptable. These values remain subject to WCAG contrast, interaction-state and production-art validation: brass-on-ivory may need a darker text/interactive variant.

## Approved school-profile information architecture

1. **Meet the school:** Its name, nickname/location, verified primary colors and prominent authentic campus/stadium/people photography, framed by CTG's welcoming editorial design.
2. **Welcoming editorial introduction:** An *original, distinctive* headline with 2–3 inviting sentences on mobile. Avoid generic template claims and institutional promotional language. **BYU working headline:** *At the Foot of the Wasatch*.
3. **The Colors We Wear:** This is a **signature feature**, immediately after the introduction, prominent and early on **every** school profile. Start with **big and proud swatches/color fields**, then accompany them with an accessible explanation, verified history, real photographs where permitted and a link to the fuller story. Keep it balanced with the rest of the school page.
4. **Explore the school:** Clear destinations to **Traditions**, **Game Day**, **Campus & History**, **People & Culture**, plus existing experiences and school information.
5. **Further stories and experiences:** Cards and editorial photography, with factual, welcoming context; preserve existing useful school/experience/rivalry content.

**Editorial standard:** A high-quality independent magazine about campuses, traditions, people and game-day experiences—not the school's own athletic marketing department. Avoid making victory/records the story of why the school deserves appreciation.

## School-color treatment and data rules

- Recognized **primary official colors** power the hero/nameplate and relevant interface details. Display bold identity and accurate labels, but never compromise accessible text contrast.
- Distinguish primary colors from **alternative, historic, throwback, sport-specific, or era-specific colors**. Each requires its own status/label, applicable dates, institutional or credible source and story before publication.
- **BYU test case:** contemporary navy-centered page; recognize beloved royal blue as a separate historical/alternative tradition with proper context. Verify authoritative brand specifications and claims before implementation; never label both as equally official primary colors without support.
- **ASU contrast test:** primary maroon and gold. Working concept shades: `#8C1D40` / `#FFC627`; confirm institutional guidance and any historic details before publication.
- Don't invent color histories. When detailed history has not been verified, show only supported primary swatches and a concise, honest explanation; leave unverified story features unpublished.
- Generalize to contrasting schools (BYU, ASU, LSU, Utah, Texas, Coastal Carolina) without hardcoded BYU-specific layout logic.

## Mobile-first design direction

- Balanced **school identity + beautiful photography + invitation**. Preserve an immersive photo but slightly shorten the hero so meaningful content appears sooner.
- Compact full-name CTG logo + accessible menu; hide/show the lengthy site tagline only where space allows.
- Breadcrumb/back to Schools; school-color banner; cinematic real photo; short editorial intro; **The Colors We Wear** prominent immediately below; scannable single-column exploration cards.
- Mobile body text readable and comfortably spaced. Avoid horizontal scroll, clipped paragraphs, tiny tap targets or excessive cards before useful content.
- Test at 320, 375, 393, 430px and desktop widths; verify heading semantics, keyboard/focus states, alt text, accessible contrast, and reduced-motion preferences when applicable.
- BYU and ASU reference mockups represent an **approved direction, not finished production wireframes**. Build a consistent reusable responsive component system.

## Rights, provenance and fact-checking — prerequisites for public release

- All concept images in `references/` are AI-generated. They may include fictional stadium details, misrepresented buildings, inaccurate logos/uniforms or imaginary historic scenes. Use them for composition only. Do **not** publish them as genuine images of real schools.
- Secure original/commissioned, properly licensed, verified public-domain/Creative Commons, institutional-permitted or expressly user-licensed photography; retain source URL, author, permitted use, attribution, modifications, expiration, restrictions and accessible alt text in an asset manifest/data model.
- Treat copyright in photographs and rights in university names/marks/logos separately. Editorial reference to schools is different from prominent mark usage suggesting institutional endorsement. Obtain appropriate permissions/legal review for disputed use.
- Verify school color values, nickname and location, culture/history claims and descriptions from credible sources. Never add fabricated images, attributions or stories just to fill a template.

## Existing application context (Copilot read-only audit, Nov 27 2026)

- Next.js App Router / TypeScript / Supabase / Vercel; root repo on Windows: `C:\Users\jorda\celebrate-the-game`.
- Current school profile is a reusable slug page: `app/schools/[slug]/page.tsx`, querying school, rivalries and experiences.
- Current fields include `PrimaryColor`, `SecondaryColor`, and legacy free-text `SchoolColors`, history, traditions, visitor notes. No first-class schema for multiple official/alternative colors or source citations.
- Existing photos are tied to **experience** records in `experience_photos`; school profiles do not have a dedicated photo query. Photographic permissions are not cleared for the new page design.
- Existing shared Navbar and CSS are based on the **old green branding**. Do not assume old assets are the approved logo. Current typography is inconsistent between Geist setup and Arial global body rule; modernize deliberately, not incidentally.
- Existing profile uses much inline styling and may hide overflow. Address layout responsibly through fluid components, not overflow clipping.
- The November stabilization release is already live. All work on the new identity must occur on a **new design branch based on latest `origin/main`**, not the old `preview/ctg-stabilization` branch.

## Proposed implementation milestones — deliberately small

0. **Create new design branch from latest `origin/main`; include this blueprint and its image references in `docs/design/`.** Only documentation and branch setup at this step.
1. **Plan data and content requirements** without schema or Supabase changes. Identify exactly what BYU content/images can be supported by current fields; establish permissions, and propose optional-data fallbacks.
2. **Prototype the reusable responsive BYU profile** in preview behind a safely scoped component or feature toggle. Preserve existing school pages and all related routes. Use truthful placeholders where photography is missing; no fake school scenes or unlicensed marks.
3. Review BYU desktop/mobile and accessibility on Vercel Preview. Then verify the template with **ASU**, including multiple primary colors.
4. Prepare approved colored wordmark and universal UI components; define design tokens and typography after reviewing screenshot parity and color contrast.
5. Expand across school profiles, the directory, homepage, and experience pages in discrete, preview-tested phases. Do not push or merge `main` without explicit owner approval.

## Saved visual references (private concept art)

| Reference | File |
|---|---|
| Approved black-and-white primary wordmark | `references/approved-wordmark-black-white.jpg` |
| Teal poles + brass pennants color board | `references/brand-teal-ivory-brass.jpg` |
| Five-school color context study | `references/school-color-context-test.jpg` |
| Editorial homepage concept | `references/homepage-editorial-concept.jpg` |
| BYU desktop, prominent Colors We Wear | `references/byu-desktop-colors-story.jpg` |
| **BYU compact mobile design direction** | `references/byu-mobile-refined.jpg` |
| ASU mobile design contrast test | `references/asu-mobile-concept.jpg` |

**Priority:** Protect and reproduce the *feeling* and the important choices; do not mechanically copy fictitious photos, logos, content, or AI-specific artifacts.
