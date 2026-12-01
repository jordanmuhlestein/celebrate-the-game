# CTG Immersive Experiences — BYU Photo Pilot

Status: **Draft implementation; NOT READY TO MERGE** (December 1, 2026)

## Approved direction

- Photography leads. Use a cinematic, authentic hero, an editorial photo journey, a full-screen gallery with thumbnails, practical visiting information near the top and below the story, and related photo cards.
- Favor remote fans worldwide while helping on-campus visitors plan a visit.
- Remove star ratings and emoji illustrations from Experience presentation (retain legacy database fields for compatibility).
- Use CTG's heritage palette with truthful school-specific color accents; no misleading photography.
- Future phases, *not* included here: optional accounts/social login, Want to Experience/I've Experienced, Fan Pledge, moderated submissions with express publication licenses.

## Safe development boundary

This branch is `work/ctg-experiences-photo-pilot-2026-12-01`, based on `main` commit `730eb2f`.
Its `vercel.json` disables automatic Vercel deployments for this exact branch while preserving prior restrictions. Do not deploy previews until artifact-level Supabase isolation is verified. No production writes or schema changes are authorized.

## What exists in this branch

- Reusable `ExperienceGallery` with thumbnails, previous/next controls, keyboard arrows in full-screen, native dialog closing, captions and photo attribution.
- Rewritten `/experiences/[slug]` rendering a large hero, story chapters, quick info, a gallery, visit guidance, and related experiences.
- Reusable `SchoolExperienceDiscovery` cards replacing stars/emoji on the school profile.
- Editorial photo data for the BYU `cougar-walk` and `cougartail` records, using the existing slugs and fields.
- Experiences without photos retain functional content and fallback surfaces.

## Critical incomplete step: add the actual image files

The photo filenames referenced in `lib/experiences/byuPilots.ts` are not in this GitHub branch yet, due to an upload/transfer limitation. **Do not merge or publish until they are present and return HTTP 200.**

The ten supplied WebP photos have been optimized and packaged in the conversation artifact `CTG_BYU_Experience_Photos_Ready.zip`. It contains `public/experiences/byu/...` with full and thumbnail variants and `photo-manifest.json`.

Unzip at repository root. Ensure the final paths match `byuPilots.ts`; keep attribution/licensing subject to founder final confirmation. Do not expose raw metadata or attach unrelated images. Original uploads remain separately available in the user's conversation.

## Editorial work remaining

The current BYU chapter copy is a *visual storytelling prototype*, not an independently fact-checked research dossier. Before publication:
1. Confirm photo ownership, permission, photographer credit and which individuals may require additional rights review.
2. Verify Cougar Walk current location/route/times and CougarTail availability and history from reliable sources; add appropriate official links.
3. Confirm exact captions, source dates and factual claims. Keep writing warm, family-friendly, and accessible to rival fans.
4. Review the images for cover crop and portrait/landscape handling; no faces should be obscured.

## QA required before merge

- Build, lint, TypeScript, regression tests and fixture-isolation scan.
- All ten image paths HTTP 200 in a protected, entirely read-only preview.
- Browser tests at 320, 390 and 1440 pixels; no overflow, broken links or unexpected Supabase traffic.
- Keyboard-focus, aria labels, screen readers, Escape and arrow keys in full-screen modal, motion preferences and image alt text.
- Test zero-photo, one-photo and many-photo experience fallbacks.
- Independently check both BYU routes, plus a random non-BYU route.
- Confirm approval of the complete protected preview and preservation of production routing.

## Future architecture

Later, store image moderation state, rights grants and private submissions separately from approved public images. Account-linked collections must enforce per-user ownership in row-level security. Do not introduce either production Auth or public file-upload endpoints in Phase 1.
