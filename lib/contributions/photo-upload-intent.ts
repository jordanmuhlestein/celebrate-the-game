import "server-only";

import { randomUUID } from "node:crypto";
import {
  CTG_PHOTO_BUCKET,
  CTG_PHOTO_MAX_BYTES,
  validatePhotoFileMetadata,
} from "./photo-safety";
import {
  PHOTO_PERMISSION_VERSION,
  validatePhotoConsent,
  type PhotoConsentInput,
} from "./photo-permissions";

/**
 * Private staging intent. No Storage token, database write, HTTP route, or
 * upload method exists in this module. It prepares a server-owned path and
 * validates per-photo rights for a future trusted intake worker.
 *
 * A future public endpoint must perform its own visitor throttling, abuse
 * challenge, anti-CSAM provider eligibility and consent capture BEFORE
 * granting upload capability. Supabase signed upload tokens last two hours;
 * do not issue one to an unchecked anonymous visitor.
 */

const SUBMISSION_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export type PhotoUploadIntent = Readonly<{
  photoId: string;
  submissionId: string;
  bucket: typeof CTG_PHOTO_BUCKET;
  privateObjectPath: string;
  declaredMime: "image/jpeg" | "image/png" | "image/webp";
  reportedSize: number;
  permission: PhotoConsentInput;
  status: "awaiting_scan";
}>;

const fileExtension: Record<PhotoUploadIntent["declaredMime"], string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export function preparePrivatePhotoIntent(args: {
  submissionId: string;
  declaredMime: string;
  reportedSize: number;
  permission: unknown;
  photoId?: string;
}): PhotoUploadIntent {
  if (!SUBMISSION_UUID.test(args.submissionId)) {
    throw new Error("Invalid contribution identifier.");
  }
  validatePhotoFileMetadata(args.declaredMime, args.reportedSize);
  const permission = validatePhotoConsent(args.permission);
  const photoId = args.photoId ?? randomUUID();
  if (!SUBMISSION_UUID.test(photoId) || permission.photoId !== photoId) {
    throw new Error("Photograph permission must match the exact upload.");
  }
  if (permission.permissionVersion !== PHOTO_PERMISSION_VERSION) {
    throw new Error("Unsupported photograph license version.");
  }
  const mime = args.declaredMime as PhotoUploadIntent["declaredMime"];
  if (args.reportedSize > CTG_PHOTO_MAX_BYTES) {
    throw new Error("Photograph size limit exceeded.");
  }
  return Object.freeze({
    photoId,
    submissionId: args.submissionId,
    bucket: CTG_PHOTO_BUCKET,
    privateObjectPath: `quarantine/${args.submissionId}/${photoId}.${fileExtension[mime]}`,
    declaredMime: mime,
    reportedSize: args.reportedSize,
    permission,
    status: "awaiting_scan" as const,
  });
}
