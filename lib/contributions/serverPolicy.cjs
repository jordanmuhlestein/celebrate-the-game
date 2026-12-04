/* eslint-disable @typescript-eslint/no-require-imports -- Node's built-in test runner and server-only CommonJS policy module. */
"use strict";
/**
 * Internal-only validation primitives for a future server-authorized intake API.
 * NOT connected to an HTTP route, browser bundle or production database.
 */
const { randomBytes, createHash, timingSafeEqual } = require("node:crypto");
const KINDS = Object.freeze(["story", "photo", "correction"]);
const STATES = Object.freeze(["received", "needs_information", "research", "ready_for_review", "approved_for_draft", "declined", "published", "quarantined"]);
const ALLOWED_NEXT = Object.freeze({
  received: ["needs_information", "research", "ready_for_review", "declined", "quarantined"],
  needs_information: ["received", "research", "ready_for_review", "declined", "quarantined"],
  research: ["needs_information", "ready_for_review", "declined", "quarantined"],
  ready_for_review: ["research", "needs_information", "approved_for_draft", "declined", "quarantined"],
  approved_for_draft: ["research", "declined", "published", "quarantined"],
  published: ["research", "quarantined"],
  declined: ["received", "quarantined"],
  quarantined: ["received", "declined"],
});
const asText = (value, max, label, required = false) => {
  if (value == null || value === "") {
    if (required) throw new TypeError(label + " is required");
    return null;
  }
  if (typeof value !== "string") throw new TypeError(label + " must be text");
  const trimmed = value.trim();
  if (trimmed.length > max || (required && !trimmed)) throw new TypeError(label + " has invalid length");
  return trimmed || null;
};
function validCorrectionUrl(value) {
  if (typeof value !== "string" || value.length > 600) throw new TypeError("Correction URL is required");
  let url;
  try { url = new URL(value); } catch { throw new TypeError("Invalid correction URL"); }
  if (url.protocol !== "https:" || !["celebratethegame.org", "www.celebratethegame.org"].includes(url.hostname) ||
      url.username || url.password || url.port) {
    throw new TypeError("Correction link must be on the CTG website");
  }
  return url.toString();
}
function validateSubmission(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new TypeError("Invalid submission");
  if (!KINDS.includes(input.kind)) throw new TypeError("Invalid submission type");
  const school_name = asText(input.school_name, 160, "School", true);
  if (school_name.length < 2) throw new TypeError("School name is too short");
  const description = asText(input.description, 6000, "Description", true);
  if (description.length < 5) throw new TypeError("Description is too short");
  const data = {
    kind: input.kind,
    school_name,
    title: asText(input.title, 180, "Title"),
    description,
    evidence_notes: asText(input.evidence_notes, 4000, "Evidence"),
    contributor_name: asText(input.contributor_name, 160, "Contributor name"),
    contributor_role: input.contributor_role == null || input.contributor_role === "" ? null : input.contributor_role,
    contributor_email: asText(input.contributor_email, 254, "Email"),
    email_updates_opt_in: input.email_updates_opt_in === true,
    proposed_correction_url: input.kind === "correction" ? validCorrectionUrl(input.proposed_correction_url) : null,
  };
  if (data.contributor_role && !["fan","alumnus","student","university_representative","photographer","other"].includes(data.contributor_role)) throw new TypeError("Invalid affiliation");
  if (data.contributor_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contributor_email)) throw new TypeError("Invalid email");
  if (data.email_updates_opt_in && !data.contributor_email) throw new TypeError("An email is required for updates");
  return data;
}
const ALLOWED_IMAGE_TYPES = Object.freeze(["image/jpeg", "image/png", "image/webp"]);
const MAX_PHOTO_BYTES = 12 * 1024 * 1024;
function validateImageMetadata({ contentType, byteSize, filename }) {
  if (!ALLOWED_IMAGE_TYPES.includes(contentType)) throw new TypeError("Unsupported image type");
  if (!Number.isSafeInteger(byteSize) || byteSize < 1 || byteSize > MAX_PHOTO_BYTES) throw new TypeError("Image exceeds size limits");
  const cleanName = asText(filename, 200, "Filename", true);
  if (/[\\/\0-\x1f]/.test(cleanName)) throw new TypeError("Unsafe filename");
  // MIME type alone is insufficient: the eventual upload API MUST also inspect
  // magic bytes, sanitize metadata, scan content and limit pixel dimensions.
  return { contentType, byteSize, filename: cleanName };
}
function validatePhotoPermission(input) {
  if (!input || typeof input !== "object") throw new TypeError("Missing permission details");
  if (input.affirms_legal_age_and_authority !== true || input.website_license_granted !== true) {
    throw new TypeError("Explicit rights and website-license confirmations are required");
  }
  if (!["name","verified_organization","none"].includes(input.public_credit_preference)) {
    throw new TypeError("Choose a valid credit preference");
  }
  return {
    rights_holder: asText(input.rights_holder, 160, "Rights holder", true),
    agreement_version: asText(input.agreement_version, 40, "Agreement version", true),
    affirms_legal_age_and_authority: true,
    website_license_granted: true,
    promotional_license_granted: input.promotional_license_granted === true,
    public_credit_preference: input.public_credit_preference,
  };
}
function createPrivateStatusToken() {
  const token = randomBytes(32).toString("base64url");
  return { token, sha256: createHash("sha256").update(token, "utf8").digest("hex") };
}
function verifyPrivateStatusToken(token, storedHash) {
  if (typeof token !== "string" || typeof storedHash !== "string" ||
      !/^[a-f0-9]{64}$/.test(storedHash) || token.length > 100) return false;
  const actual = createHash("sha256").update(token, "utf8").digest();
  const expected = Buffer.from(storedHash, "hex");
  return timingSafeEqual(actual, expected);
}
function assertTransition(from, to, { humanApproved = false, photoAssets = [], licenseRevoked = false } = {}) {
  if (!STATES.includes(from) || !STATES.includes(to) || !ALLOWED_NEXT[from].includes(to)) {
    throw new Error("Invalid moderation state transition");
  }
  if (to === "published") {
    if (!humanApproved) throw new Error("Human approval required for publication");
    if (licenseRevoked) throw new Error("Withdrawn photo license prevents publication");
    if (!Array.isArray(photoAssets) || photoAssets.some((item) =>
      item.scan_status !== "clean" || item.rights_review !== "approved" || item.has_web_license !== true
    )) throw new Error("Every image must be cleared for publication");
  }
  return true;
}
module.exports = {
  validateSubmission,
  validateImageMetadata,
  validatePhotoPermission,
  createPrivateStatusToken,
  verifyPrivateStatusToken,
  assertTransition,
  KINDS,
  STATES,
};
