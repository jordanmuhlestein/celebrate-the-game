import "server-only";

import { inspectPhotoBytes, type AllowedPhotoMime } from "./photo-file-validation";
import { moderateScreenedImage, type ImageModerationDecision } from "./photo-moderation";
import { decodeAndSanitizePhoto } from "./photo-image-sanitizer";

/**
 * Scanner orchestration. Inert until explicitly called by a trusted backend.
 *
 * CRITICAL: upload routes MUST NOT call this until real implementations exist
 * for every dependency below. General moderation must never be given known or
 * suspected child sexual abuse content; the specialized lawful precheck must
 * make that decision before any call to the general moderation provider.
 *
 * Do not let contributor JSON influence scanner verdicts or substitute booleans
 * for genuine service checks. No DB writes or review state transitions occur here.
 */
export type PrivatePhotoScannerDependencies = Readonly<{
  malwareCheck(original: Buffer): Promise<"clean" | "blocked">;
  illegalContentCheck(original: Buffer): Promise<"cleared" | "quarantine">;
  decodeAndSanitize(original: Buffer, mime: AllowedPhotoMime): Promise<{
    preview: Buffer;
    previewMime: "image/jpeg" | "image/webp";
    decoded: boolean;
    metadataRemoved: boolean;
    width: number;
    height: number;
  }>;
  moderate(preview: Buffer, mime: "image/jpeg" | "image/webp"): Promise<ImageModerationDecision>;
}>;

export class PhotoSafetyQuarantine extends Error {
  constructor(readonly reason: "malware" | "unlawful_content" | "moderation" | "validation") {
    super("This photograph cannot be presented for editorial review.");
  }
}

export type CleanPhotoCandidate = Readonly<{
  originalSha256: string;
  originalMime: AllowedPhotoMime;
  originalSizeBytes: number;
  preview: Buffer;
  previewMime: "image/jpeg" | "image/webp";
  previewWidth: number;
  previewHeight: number;
  scannerVersion: string;
  moderationModel: string;
  screenedAt: string;
}>;

export async function screenPhotoCandidate(
  original: Buffer,
  declaredMime: string,
  deps: PrivatePhotoScannerDependencies,
  scannerVersion: string,
): Promise<CleanPhotoCandidate> {
  // A worker must supply real scanners. No default dummy scanner is available.
  if (!deps || !deps.malwareCheck || !deps.illegalContentCheck ||
      !deps.decodeAndSanitize || !deps.moderate ||
      !scannerVersion || scannerVersion.length > 100) {
    throw new PhotoSafetyQuarantine("validation");
  }

  let inspected: ReturnType<typeof inspectPhotoBytes>;
  try {
    inspected = inspectPhotoBytes(original, declaredMime);
  } catch {
    throw new PhotoSafetyQuarantine("validation");
  }

  // No image decode, rendering or general-purpose AI call before these prechecks.
  const malware = await deps.malwareCheck(original);
  if (malware !== "clean") throw new PhotoSafetyQuarantine("malware");
  const legality = await deps.illegalContentCheck(original);
  if (legality !== "cleared") throw new PhotoSafetyQuarantine("unlawful_content");

  const sanitized = await deps.decodeAndSanitize(original, inspected.mime);
  if (!sanitized || sanitized.decoded !== true ||
      sanitized.metadataRemoved !== true ||
      !Buffer.isBuffer(sanitized.preview) ||
      sanitized.preview.length < 1 || sanitized.preview.length > 2 * 1024 * 1024 ||
      !["image/jpeg", "image/webp"].includes(sanitized.previewMime) ||
      !Number.isSafeInteger(sanitized.width) ||
      !Number.isSafeInteger(sanitized.height) ||
      sanitized.width < 1 || sanitized.height < 1 ||
      sanitized.width > 6000 || sanitized.height > 6000) {
    throw new PhotoSafetyQuarantine("validation");
  }

  // Even sanitized output must have the declared signature.
  try { inspectPhotoBytes(sanitized.preview, sanitized.previewMime); }
  catch { throw new PhotoSafetyQuarantine("validation"); }

  // The general AI moderation provider receives only the cleared, sanitized image.
  const decision = await deps.moderate(sanitized.preview, sanitized.previewMime);
  if (!decision || decision.status !== "passed") {
    throw new PhotoSafetyQuarantine("moderation");
  }
  return {
    originalSha256: inspected.sha256,
    originalMime: inspected.mime,
    originalSizeBytes: inspected.size,
    preview: sanitized.preview,
    previewMime: sanitized.previewMime,
    previewWidth: sanitized.width,
    previewHeight: sanitized.height,
    scannerVersion,
    moderationModel: decision.model,
    screenedAt: decision.inspectedAt,
  };
}

/** Optional provider adapter: specialized precheck must have happened upstream. */
/** Production decoder adapter; invoke only after malware and specialized checks. */
export const trustedImageDecoder = decodeAndSanitizePhoto;

export function createGeneralModerationAdapter(apiKey: string) {
  return (safeImage: Buffer, mime: "image/jpeg" | "image/webp") =>
    moderateScreenedImage(safeImage, mime,
      { illegalContentPrecheck: "cleared", apiKey });
}
