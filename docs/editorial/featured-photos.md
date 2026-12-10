# Choose a featured photo

## Database-backed Experiences

1. In the Supabase Table Editor, open `experience_photos` and filter by the story’s `experience_id`.
2. Check `featured_flag` on the approved photo you want visitors to see first. Clear the flag on the previous featured photo, if any.
3. Confirm the cover on the Experience page and the school profile. If the Experience is in the homepage rotation, its cover is also used there.

With no featured flag, the approved photo with the lowest `sort_order` is used. Use only photos already cleared for public use in the published photo records.

## Cougar Walk and other repository-managed stories

- For a BYU pilot Experience, open `lib/experiences/byuPilots.ts`, find the story, and set `featuredPhotoId` to the chosen photo’s `id`.
- For a Site or Eat, find its entry under `lib/around-campus/`. Add its approved photos to `photos` and set `featuredPhotoId` to the photo you want on the school card. Use the same photo fields as the existing BYU examples, with a descriptive alt, visible credit and recorded license.

Leave `featuredPhotoId` out to use the first photo. Sites and Eats show the featured photo first and up to two additional photos in their listed order. Include extras when they show something distinct, such as the dish, storefront or view. Preview and publish the repository change to update the public cards.
