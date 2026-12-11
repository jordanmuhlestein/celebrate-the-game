import { createHash } from "node:crypto";
import { CTG_PHOTO_MAX_BYTES } from "./photo-safety";

export type AllowedPhotoMime = "image/jpeg" | "image/png" | "image/webp";

/**
 * File signature verification is an initial filter only; it does not safely
 * decode an image, scan malware or establish that the image is benign.
 */
export function inspectPhotoBytes(bytes: Buffer, declared: string): {
  mime: AllowedPhotoMime;
  sha256: string;
  size: number;
} {
  if (!Buffer.isBuffer(bytes) || !bytes.length || bytes.length > CTG_PHOTO_MAX_BYTES) {
    throw new Error("Invalid photograph size.");
  }
  const jpeg = bytes.length >= 4 && bytes[0] === 0xff &&
    bytes[1] === 0xd8 && bytes[2] === 0xff;
  const png = bytes.length >= 8 &&
    bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  const webp = bytes.length >= 12 &&
    bytes.toString("ascii",0,4) === "RIFF" &&
    bytes.toString("ascii",8,12) === "WEBP";
  const mime: AllowedPhotoMime | null =
    jpeg ? "image/jpeg" : png ? "image/png" : webp ? "image/webp" : null;
  if (!mime || mime !== declared) {
    throw new Error("The file is not a supported photograph.");
  }
  return {
    mime,
    sha256: createHash("sha256").update(bytes).digest("hex"),
    size: bytes.byteLength,
  };
}
