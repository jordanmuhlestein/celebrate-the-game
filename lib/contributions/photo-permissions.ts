/**
 * Fan photo consent, version 1.
 *
 * This module deliberately provides no upload, publication, or storage API.
 * Public photo intake must remain disabled until the storage and moderation
 * workflow passes review.
 */
export const PHOTO_PERMISSION_VERSION = "ctg-photo-license-v2" as const;

export const PHOTO_PERMISSION_COPY = {
  copyright: "You retain copyright in each photograph you submit. You are not transferring ownership to Celebrate The Game.",
  requiredWebsite: "For this photograph, I grant Celebrate The Game a nonexclusive, worldwide, royalty-free license to privately store, screen, review, reproduce, crop, resize, and display it with my selected photographer credit on Celebrate The Game\'s website and related editorial or educational pages. I keep my copyright. CTG cannot use my photograph for advertising, marketing campaigns, endorsements, merchandise, resale, or sublicensing to third parties. This permission does not include use in promotional social media posts.",
  ownership: "I took this photograph, or I have written authority from its copyright owner to grant the permissions selected for this specific photograph.",
  people: "I understand that permission from the photographer does not replace any needed permission concerning identifiable people, especially children. I will disclose if identifiable children appear.",
  withdrawal: "If you need to report a rights concern or request removal, contact Celebrate The Game. Removal requests will be reviewed promptly; previously distributed copies may not be fully retrievable.",
} as const;

export type PhotoConsentInput = {
  photoId: string;
  permissionVersion: typeof PHOTO_PERMISSION_VERSION;
  photographerName: string;
  creditPreference: "named" | "anonymous";
  photographerCredit: string;
  rightsDeclaration: "creator" | "authorized_agent";
  writtenAuthorizationConfirmed: boolean;
  websiteEditorial: true;
  identifiableChildren: boolean;
  identifiablePeople: boolean;
  consentAttested: true;
};

export type PhotoConsentRecord = Readonly<PhotoConsentInput & {
  attestedAt: string;
  uploadSha256: string;
}>;

const MAX_CREDIT = 160;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const SHA256 = /^[a-f0-9]{64}$/i;
const safeText = (text: unknown): text is string =>
  typeof text === "string" && text.trim().length > 0 &&
  text.trim().length <= MAX_CREDIT &&
  !/[\u0000-\u001f\u007f]/.test(text);

/** Always validate again on the server, never trust client checkbox state. */
export function validatePhotoConsent(value: unknown): PhotoConsentInput {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Photo permission is required for every photograph.");
  }
  const input = value as Record<string, unknown>;
  if (typeof input.photoId !== "string" || !UUID.test(input.photoId) ||
      input.permissionVersion !== PHOTO_PERMISSION_VERSION ||
      !safeText(input.photographerName) ||
      !["named", "anonymous"].includes(String(input.creditPreference)) ||
      typeof input.identifiableChildren !== "boolean" ||
      typeof input.identifiablePeople !== "boolean" ||
      !["creator", "authorized_agent"].includes(String(input.rightsDeclaration)) ||
      (input.rightsDeclaration === "authorized_agent" && input.writtenAuthorizationConfirmed !== true) ||
      typeof input.writtenAuthorizationConfirmed !== "boolean" ||
      input.websiteEditorial !== true ||
      Object.prototype.hasOwnProperty.call(input, "socialMedia") ||
      Object.prototype.hasOwnProperty.call(input, "ctgPromotion") ||
      input.consentAttested !== true) {
    throw new Error("Please complete the permission for this individual photograph.");
  }
  if (input.creditPreference === "named" && !safeText(input.photographerCredit)) {
    throw new Error("Please provide the photographer credit.");
  }
  if (input.creditPreference === "anonymous" &&
      input.photographerCredit !== "") {
    throw new Error("Anonymous photographs must not expose a public credit.");
  }
  return {
    photoId: input.photoId as string,
    permissionVersion: PHOTO_PERMISSION_VERSION,
    photographerName: (input.photographerName as string).trim(),
    creditPreference: input.creditPreference as "named" | "anonymous",
    photographerCredit: (input.photographerCredit as string).trim(),
    rightsDeclaration: input.rightsDeclaration as "creator" | "authorized_agent",
    writtenAuthorizationConfirmed: input.writtenAuthorizationConfirmed as boolean,
    websiteEditorial: true,
    identifiableChildren: input.identifiableChildren as boolean,
    identifiablePeople: input.identifiablePeople as boolean,
    consentAttested: true,
  };
}

/** Called only after independently verifying the actual stored object digest. */
export function sealPhotoConsent(
  input: PhotoConsentInput, uploadSha256: string, attestedAt: string,
): PhotoConsentRecord {
  if (!SHA256.test(uploadSha256) || !Number.isFinite(Date.parse(attestedAt))) {
    throw new Error("A verified upload digest and valid timestamp are required.");
  }
  return Object.freeze({ ...validatePhotoConsent(input), uploadSha256: uploadSha256.toLowerCase(), attestedAt });
}
