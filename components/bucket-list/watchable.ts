export function canWatchFromAfar(slug: string) {
  return /(?:^|-)(script-ohio|running-through-the-t)(?:-|$)/.test(slug);
}
