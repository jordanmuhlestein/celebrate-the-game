/**
 * Choose a cover image for each Experience from its approved photo records.
 *
 * Prefer the photo explicitly marked as featured. Otherwise display the
 * earliest photo by sort order. Never depend on a hard-coded school or slug.
 * Photo records are read only; this helper does not mutate the database.
 */
export type ExperiencePhotoCoverRow = {
  experience_id: number | string;
  photo_url: string | null;
  featured_flag?: boolean | null;
  sort_order?: number | null;
};

export function experiencePhotoCovers(
  rows: readonly ExperiencePhotoCoverRow[] | null | undefined
): Record<string, string> {
  const selected = new Map<string, ExperiencePhotoCoverRow>();

  for (const row of rows ?? []) {
    if (!row.photo_url) continue;

    const key = String(row.experience_id);
    const current = selected.get(key);
    const priority = row.featured_flag ? 1 : 0;
    const currentPriority = current?.featured_flag ? 1 : 0;
    const order = row.sort_order ?? Number.MAX_SAFE_INTEGER;
    const currentOrder = current?.sort_order ?? Number.MAX_SAFE_INTEGER;

    if (!current || priority > currentPriority ||
        (priority === currentPriority && order < currentOrder)) {
      selected.set(key, row);
    }
  }

  return Object.fromEntries(
    Array.from(selected.entries(), ([id, photo]) => [id, photo.photo_url!])
  );
}
