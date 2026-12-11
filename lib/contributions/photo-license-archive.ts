import "server-only";
import { createHash } from "node:crypto";
import { contributionDb } from "./intake";
import {
  PHOTO_PERMISSION_VERSION,
  PHOTO_PERMISSION_COPY,
  sealPhotoConsent,
  validatePhotoConsent,
  type PhotoConsentInput,
} from "./photo-permissions";

type ContributorDb = ReturnType<typeof contributionDb>;

/**
 * Canonical legal terms and each acceptance remain in the dedicated contributor DB.
 * This function is NOT an upload API; call only after an actual private image
 * object has been verified and the authenticated submission has been authorized.
 */
export async function recordPhotoLicenseAcceptance(
  db: ContributorDb,
  submitted: unknown,
  verifiedPhotoSha256: string,
  submissionId: string | null,
) {
  const consent: PhotoConsentInput = validatePhotoConsent(submitted);
  const terms = [
    PHOTO_PERMISSION_COPY.copyright,
    PHOTO_PERMISSION_COPY.requiredWebsite,
    PHOTO_PERMISSION_COPY.ownership,
    PHOTO_PERMISSION_COPY.people,
    PHOTO_PERMISSION_COPY.withdrawal,
  ].join("\n\n");
  const expectedHash = createHash("sha256").update(terms, "utf8").digest("hex");

  const { data: version, error: readError } = await db
    .from("ctg_photo_license_versions")
    .select("full_text,text_sha256")
    .eq("version", PHOTO_PERMISSION_VERSION)
    .single();
  if (readError || !version || version.full_text !== terms || version.text_sha256 !== expectedHash) {
    throw new Error("The legal terms could not be independently verified; no permission was recorded.");
  }

  const record = sealPhotoConsent(consent, verifiedPhotoSha256, new Date().toISOString());
  const { data, error } = await db.from("ctg_photo_license_acceptances")
    .insert({
      photo_id: record.photoId,
      submission_id: submissionId,
      license_version: record.permissionVersion,
      license_text_snapshot: terms,
      license_text_sha256: expectedHash,
      photo_sha256: record.uploadSha256,
      photographer_name: record.photographerName,
      photographer_credit: record.photographerCredit,
      credit_preference: record.creditPreference,
      rights_declaration: record.rightsDeclaration,
      written_authorization_confirmed: record.writtenAuthorizationConfirmed,
      website_editorial: true,
      official_social_media: true,
      identifiable_people: record.identifiablePeople,
      identifiable_children: record.identifiableChildren,
      consent_attested: true,
      accepted_at: record.attestedAt,
    })
    .select("id,photo_id,license_version,accepted_at")
    .single();
  if (error || !data) throw new Error("The photo agreement could not be saved.");
  return data;
}
