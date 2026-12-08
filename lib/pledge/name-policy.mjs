/**
 * Optional *private* founder-visible name; no public directory and no email.
 * Empty string means the signer opts to remove an earlier private name.
 * Use this single policy at the boundary before calling privileged RPCs.
 * Treat names as untrusted plain text in all admin views and CSV exports.
 */
export function normalizePledgeDisplayName(input) {
  if (typeof input !== "string") return null;
  const name = input.normalize("NFC").trim().replace(/[ \t]+/gu, " ");
  if (name === "") return "";
  // Unicode letters/diacritics and ordinary punctuation are welcome.
  // Reject controls, bidirectional formatting, HTML tags, emails/URLs.
  if ([...name].length > 80 || new TextEncoder().encode(name).length > 256 ||
      /[\p{Cc}\p{Cf}<>]/u.test(name) ||
      /(?:https?:\/\/|www\.|@)/iu.test(name)) return null;
  return name;
}
