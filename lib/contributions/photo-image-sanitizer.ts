import "server-only";

import sharp from "sharp";
import { inspectPhotoBytes, type AllowedPhotoMime } from "./photo-file-validation";

/**
 * Trusted-worker image sanitizer. Call only AFTER independent malware and
 * specialized unlawful-content screening have cleared the original.
 *
 * Sharp decodes/rasterizes the original and re-encodes only its pixel data.
 * By default Sharp strips EXIF, XMP, IPTC, and other metadata. We never call
 * keepMetadata, keepExif, withMetadata or copy raw original bytes.
 *
 * This does not provide malware screening or child-safety screening itself.
 * Run the worker with limited CPU/memory, no write access to public storage,
 * and no network access except to explicitly approved scanning endpoints.
 */
const MAX_INPUT_PIXELS = 40_000_000;
const MAX_DIMENSION = 9000;
const MAX_PREVIEW_BYTES = 2 * 1024 * 1024;
const PREVIEW_EDGE = 1600;

export type SanitizedPhoto = Readonly<{
  preview: Buffer;
  previewMime: "image/webp";
  decoded: true;
  metadataRemoved: true;
  width: number;
  height: number;
}>;

export async function decodeAndSanitizePhoto(
  original: Buffer,
  declaredMime: AllowedPhotoMime,
): Promise<SanitizedPhoto> {
  // Initial signature and size preflight; strict decoding follows below.
  inspectPhotoBytes(original, declaredMime);
  const source = sharp(original, {
    failOn: "warning",
    limitInputPixels: MAX_INPUT_PIXELS,
    pages: 1,
    animated: false,
    sequentialRead: true,
  });
  const header = await source.metadata();
  if (header.mediaType !== declaredMime ||
      typeof header.width !== "number" ||
      typeof header.height !== "number" ||
      !Number.isSafeInteger(header.width) ||
      !Number.isSafeInteger(header.height) ||
      header.width < 1 || header.height < 1 ||
      header.width > MAX_DIMENSION || header.height > MAX_DIMENSION ||
      header.width * header.height > MAX_INPUT_PIXELS ||
      // No multipage images or animated content in the pilot.
      (header.pages !== undefined && header.pages !== 1)) {
    throw new Error("This image could not be safely decoded.");
  }

  // Rotate pixel data before stripping source metadata including EXIF orientation.
  const { data, info } = await source
    .rotate()
    .resize({ width: PREVIEW_EDGE, height: PREVIEW_EDGE, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78, effort: 4, loop: 0 })
    .toBuffer({ resolveWithObject: true });

  if (!Buffer.isBuffer(data) || data.byteLength < 1 ||
      data.byteLength > MAX_PREVIEW_BYTES ||
      info.format !== "webp" ||
      !Number.isSafeInteger(info.width) ||
      !Number.isSafeInteger(info.height) ||
      info.width < 1 || info.height < 1 ||
      info.width > PREVIEW_EDGE || info.height > PREVIEW_EDGE) {
    throw new Error("Could not produce a safe private preview.");
  }

  // Verify the derivative using another decoder, never infer safety from MIME.
  inspectPhotoBytes(data, "image/webp");
  const derivative = await sharp(data, { failOn: "warning", pages: 1 }).metadata();
  if (derivative.mediaType !== "image/webp" ||
      derivative.pages !== undefined && derivative.pages !== 1 ||
      derivative.exif !== undefined ||
      derivative.xmp !== undefined ||
      derivative.iptc !== undefined ||
      derivative.icc !== undefined) {
    throw new Error("Private preview metadata sanitation could not be verified.");
  }

  return {
    preview: data,
    previewMime: "image/webp",
    decoded: true,
    metadataRemoved: true,
    width: info.width,
    height: info.height,
  };
}
