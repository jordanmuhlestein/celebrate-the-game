import "server-only";

import { timingSafeEqual } from "node:crypto";
import { contributionDb, requireIntakeConfiguration } from "./intake";
import { CTG_PHOTO_BUCKET } from "./photo-safety";

export const CTG_SAFE_PHOTO_PREVIEW_BUCKET = "ctg-fan-photo-safe-previews" as const;
const PHOTO_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const SAFE_PATH = /^safe\/([0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})\/[A-Za-z0-9_-]+\.(?:jpg|webp|png)$/i;

export class PhotoPreviewDenied extends Error {
  constructor() { super("Photo preview is unavailable."); }
}

type SafePreview = Readonly<{
  url: string;
  expiresInSeconds: 45;
  photoId: string;
  photographerCredit: string;
  licenseVersion: string;
  acceptedAt: string;
}>;

/**
 * For an authenticated, server-only founder dashboard route ONLY.
 * No public route is defined in this module; the separate protected
 * editorial-dashboard deployment must implement no-store/CSRF/access policy.
 *
 * Verifies the supplied Supabase Auth access token with the contributor project
 * and compares project-local authenticated user UUID to an exact allowlist.
 * Does NOT authorize by email, user_metadata, or claimed browser roles.
 */
export async function founderSafePhotoPreview(
  accessToken: string,
  photoId: string,
  env: NodeJS.ProcessEnv = process.env,
): Promise<SafePreview> {
  const founderUid = env.CTG_CONTRIBUTE_FOUNDER_USER_ID;
  if (!accessToken || accessToken.length > 4096 ||
      !PHOTO_UUID.test(photoId) ||
      !founderUid || !PHOTO_UUID.test(founderUid) ||
      env.CTG_PHOTO_FOUNDER_PREVIEW_ENABLED !== "1" ||
      env.VERCEL_ENV !== "production" ||
      env.CTG_PREVIEW_FIXTURES === "1" ||
      env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1") {
    throw new PhotoPreviewDenied();
  }

  // We deliberately use the contributor-only project, never the school content DB.
  let db: ReturnType<typeof contributionDb>;
  try {
    db = contributionDb(requireIntakeConfiguration(env, { allowPaused: true }));
  } catch {
    throw new PhotoPreviewDenied();
  }
  const { data: auth, error: authError } = await db.auth.getUser(accessToken);
  if (authError || !auth.user) throw new PhotoPreviewDenied();

  const authenticatedUid = Buffer.from(auth.user.id.replaceAll("-", "").toLowerCase(), "hex");
  const trustedUid = Buffer.from(founderUid.replaceAll("-", "").toLowerCase(), "hex");
  if (authenticatedUid.length !== 16 || trustedUid.length !== 16 ||
      !timingSafeEqual(authenticatedUid, trustedUid)) {
    throw new PhotoPreviewDenied();
  }

  const { data, error } = await db.rpc("ctg_pilot_safe_photo_preview", {
    p_photo_id: photoId,
  });
  if (error || !data || typeof data !== "object" || Array.isArray(data)) {
    throw new PhotoPreviewDenied();
  }
  const card = data as Record<string, unknown>;
  const path = card.safe_derivative_path;
  if (card.photo_id !== photoId ||
      typeof path !== "string" ||
      !SAFE_PATH.test(path) ||
      !path.startsWith(`safe/${photoId}/`) ||
      typeof card.photographer_credit !== "string" ||
      typeof card.license_version !== "string" ||
      !Number.isFinite(Date.parse(String(card.accepted_at)))) {
    throw new PhotoPreviewDenied();
  }

  // This method never signs CTG_PHOTO_BUCKET: raw originals must remain private.
  if (CTG_SAFE_PHOTO_PREVIEW_BUCKET === CTG_PHOTO_BUCKET) {
    throw new PhotoPreviewDenied();
  }
  const { data: signed, error: signError } = await db.storage
    .from(CTG_SAFE_PHOTO_PREVIEW_BUCKET)
    .createSignedUrl(path, 45);
  if (signError || typeof signed?.signedUrl !== "string") {
    throw new PhotoPreviewDenied();
  }
  try {
    const url = new URL(signed.signedUrl);
    if (url.protocol !== "https:" ||
        url.origin !== env.CTG_CONTRIBUTE_DB_URL ||
        !url.pathname.includes("/storage/v1/object/sign/" + CTG_SAFE_PHOTO_PREVIEW_BUCKET + "/")) {
      throw new Error("Invalid signed storage URL");
    }
  } catch { throw new PhotoPreviewDenied(); }
  return {
    url: signed.signedUrl,
    expiresInSeconds: 45,
    photoId,
    photographerCredit: card.photographer_credit,
    licenseVersion: card.license_version,
    acceptedAt: String(card.accepted_at),
  };
}
