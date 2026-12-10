export function chooseSurprise(slugs: readonly string[], seen: readonly string[], current?: string) {
  const candidates = slugs.filter((slug) => slug !== current);
  const unseen = candidates.filter((slug) => !seen.includes(slug));
  const pool = unseen.length ? unseen : candidates;
  const slug = pool[Math.floor(Math.random() * pool.length)];
  if (!slug) return undefined;
  return { slug, seen: [...(unseen.length ? seen : current ? [current] : []), slug] };
}
