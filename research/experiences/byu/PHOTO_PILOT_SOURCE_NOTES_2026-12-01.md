# BYU Experience Photo Pilot — source findings and editorial checks

**Date:** December 1, 2026  
**Status:** Research notes; draft, not verified for publication  
**Scope:** Cougar Walk and CougarTail photo-led articles for Celebrate The Game  
**Safety:** No photo rights assumed beyond founder-supplied originals; no production content change

## Cougar Walk

### Verified from official BYU sources

- BYU Athletics' [2026 Fan Events guide](https://byucougars.com/sports/fan-events) says Cougar Canyon occupies Canyon Road, immediately west of LaVell Edwards Stadium. It opens **three and a half hours before kickoff** and the team moves through on the Cougar Walk **two and a half hours before kickoff**. The guide describes fan greetings, high-fives and autographs, but does not guarantee any particular interaction on every occasion.
- In the [June 18, 2019 BYU Athletics announcement](https://byucougars.com/news/2019/06/18/cougar-canyon-coming-to-edwards-stadium-in-2019), BYU introduced **Cougar Canyon** as a new game-day gathering, and explicitly called the Cougar Walk a **traditional** team walk that would now pass through the new area. **Do not claim that the Cougar Walk itself began in 2019.**
- [BYU's stadium description](https://byucougars.com/lavell-edwards-stadium) separately confirms fans gather to greet players and coaches along the approach to the stadium.
- An example [2024 home-game announcement](https://byucougars.com/news/2024/10/7/byu-football-homecoming-game-week-arizona) specifies a route from the **north end of Cougar Canyon through the southwest corner of the stadium**. Historical game-specific times differed, so the published visitor panel should link to the current BYU Fan Events guide and recommend verifying times for the individual game.

### Image-order recommendation

1. IMG_8651 — cinematic hero, players greeting fans.
2. IMG_8647 — supporters and cheer squad gather.
3. IMG_8644 — brass band in motion.
4. IMG_8642 — BYU flags and color guard.
5. IMG_8654 — additional greetings as the team passes.

This narrative is not a literal second-by-second chronology: the images depict successive aspects of the event, not independently verified timestamps. Caption language should avoid promising an exact sequence that we did not document.

**Suggested “Plan your visit” (draft):** “On football home-game days, Cougar Canyon occupies Canyon Road just west of LaVell Edwards Stadium. BYU's 2026 guide places the Cougar Walk around 2½ hours before kickoff, but plans can change. Check BYU Athletics' current game-day announcements before heading over.” [Official guide](https://byucougars.com/sports/fan-events)

## CougarTail

### Verified from BYU and BYU Athletics sources

- BYU Magazine's [Cougar Eats: A BYU Dining History (Summer 2022)](https://magazine.byu.edu/article/cougar-eats-a-byu-dining-history/) places the Cougar Tail's **first sale at BYU sporting events in 2006** and describes it as a **15-inch maple bar**. The historical sales figure and ESPN recognition in that article are dated: avoid presenting them as current.
- The [BYU Magazine 150 Moments feature (Summer 2025)](https://magazine.byu.edu/article/150-moments-that-made-brigham-young-university/) describes the treat as conceived in **2003** with custom frying baskets needed for its length. An indexed timeline summary mentions the early idea; confirm the detailed interactive moment before elevating that date into published body copy.
- Another [BYU Magazine feature](https://magazine.byu.edu/article/the-teams-behind-the-team/) calls an earlier Cougar Tail **18 inches**, not 15. Dimensions vary across historical institutional accounts; for the feature, favor “enormous” or “oversized,” or clearly attribute an exact measurement to its source rather than claim a fixed universal length.
- [BYU Athletics' May 2026 Fan Fest account](https://byucougars.com/news/2026/05/21/cougar-nation-represents-at-farmington-fan-fest) documents CougarTail availability at a separate fan event. This does **not** establish where it is sold at each stadium or arena on every game day.
- [BYU Athletics' August 2022 announcement](https://byucougars.com/news/2022/08/23/built-bar-re-ups-with-byu-athletics-and-student-athletes-launches-new-cougartail-bar) refers to the signature original maple bar donut as created by BYU Dining Services; its separate snack-bar product should not be confused with the boxed stadium pastry.

### Image-order recommendation

1. IMG_8660 — the racks establish anticipation.
2. IMG_8665 — the box and stadium establish place.
3. IMG_8663 — the pastry emerging from the box is the reveal, and a strong hero.
4. IMG_8662 — the package's own language is a delightful detail.
5. IMG_8658 — the plush souvenir is a charming ending.

**Editorial note:** The story's surprise sequence need not exactly follow the gallery order. The best hero may appear again in a later moment of the narrative.

**Suggested “Plan your visit” (draft):** “Look for CougarTails at BYU events and game-day concessions; exact availability and locations vary. For a specific football game, check the current BYU Athletics or concessions information. The oversized pastry makes sharing part of the fun.” Avoid asserting that every basketball game carries CougarTails without current confirmation.

## Photo and rights checklist (before publication)

- Confirm founder ownership or publication license for all ten photos.
- Finalize photographer credit, accurate image dates if used, and people-aware captions.
- Treat the readable BYU marks on clothing and boxes as authentic incidental documentation, not authorization to market CTG merchandise using those marks.
- Keep any unreviewed submissions private in future upload architecture.
- Maintain originals separately from resized web renditions; strip private metadata from published versions.

## Release checklist

- Import the 10 full-size WebP photographs and 10 thumbnails under the paths in `lib/experiences/byuPilots.ts`; current PR intentionally has no binaries.
- Independently review body copy, gallery captions, alt descriptions, and source links.
- Re-run CI and browser testing with real assets in protected fixture preview.
- Owner approval is required before merge or production publication.
