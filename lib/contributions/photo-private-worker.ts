import "server-only";

import { timingSafeEqual } from "node:crypto";
import {
  PhotoSafetyQuarantine,
  screenPhotoCandidate,
  type PrivatePhotoScannerDependencies,
} from "./photo-screening-pipeline";
import { inspectPhotoBytes } from "./photo-file-validation";

/**
 * Storage/database adapter for a FUTURE trusted worker.
 * No public endpoint, queue consumer, credentials, or deployment exists here.
 * All methods must be implemented on a private, isolated backend.
 */
export type PrivatePhotoJob = Readonly<{
  photoId: string;
  originalSha256: string;
  declaredMime: "image/jpeg" | "image/png" | "image/webp";
}>;

export type PrivatePhotoJobPort = Readonly<{
  /** Must atomically claim an awaiting_scan row; false for every other state. */
  claim(photoId: string): Promise<boolean>;
  /** Must return only the quarantined original associated with the claimed row. */
  readOriginal(photoId: string): Promise<Buffer>;
  /** Verify immutable accepted, per-photo copyright license matches original SHA. */
  hasMatchingLicense(photoId: string, sha256: string): Promise<boolean>;
  /** Persist sanitized derivative to private preview bucket with upsert=false. */
  writeSafeDerivative(photoId: string, bytes: Buffer): Promise<string>;
  /** Must recheck verified rights, scanner receipts, withdrawal, and scan state atomically. */
  completeSafe(photoId: string, details: {
    originalSha256: string;
    derivativePath: string;
    previewMime: "image/jpeg" | "image/webp";
    scannerVersion: string;
    moderationModel: string;
    screenedAt: string;
  }): Promise<boolean>;
  /** Best-effort compensation if derivative persisted but DB promotion failed. */
  deleteSafeDerivative(path: string): Promise<void>;
  /** Mark claimed job quarantined; never retry flagged or failed images automatically. */
  quarantine(photoId: string, reason: PrivatePhotoQuarantineReason): Promise<void>;
}>;

export type PrivatePhotoQuarantineReason = PhotoSafetyQuarantine["reason"] |
  "screening_or_storage_failure";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const SHA = /^[a-f0-9]{64}$/;
const PRIVATE_DERIVATIVE = /^safe\/[0-9a-f-]{36}\/[a-zA-Z0-9_-]+\.webp$/;

/** Constant-time hex hash equality after strict validation. */
function matchesDigest(received: string, expected: string): boolean {
  if (!SHA.test(received) || !SHA.test(expected)) return false;
  return timingSafeEqual(Buffer.from(received, "hex"), Buffer.from(expected, "hex"));
}

/**
 * One-shot, fail-closed orchestration. This is a testable state machine,
 * NOT an operational worker until actual privileged port implementations
 * and the independent screening providers have passed safety review.
 *
 * Never logs, returns, or exposes raw image bytes or unreviewed previews.
 */
export async function processPrivatePhotoJob(
  job: PrivatePhotoJob,
  port: PrivatePhotoJobPort,
  scanners: PrivatePhotoScannerDependencies,
  scannerVersion: string,
): Promise<"screened" | "quarantined" | "not_claimed"> {
  if (!job || !UUID.test(job.photoId) || !SHA.test(job.originalSha256) ||
      !["image/jpeg", "image/png", "image/webp"].includes(job.declaredMime)) {
    throw new Error("Invalid private photograph job identity.");
  }
  if (!await port.claim(job.photoId)) return "not_claimed";

  let derivativePath: string | null = null;
  let promotionUnconfirmed = false;
  try {
    const original = await port.readOriginal(job.photoId);
    // Verify identity and authority before any scanner, decoder or provider sees the bytes.
    const inspected = inspectPhotoBytes(original, job.declaredMime);
    if (!matchesDigest(inspected.sha256, job.originalSha256)) {
      throw new Error("Original image fingerprint mismatch.");
    }
    if (await port.hasMatchingLicense(job.photoId, inspected.sha256) !== true) {
      throw new Error("Per-photograph permission is missing or withdrawn.");
    }
    const candidate = await screenPhotoCandidate(
      original, job.declaredMime, scanners, scannerVersion,
    );
    if (candidate.previewMime !== "image/webp") {
      throw new Error("Invalid private derivative format.");
    }
    const path = await port.writeSafeDerivative(job.photoId, candidate.preview);
    // Do not trust a storage adapter returning the raw original path or another photo ID.
    if (!PRIVATE_DERIVATIVE.test(path) || !path.startsWith(`safe/${job.photoId}/`)) {
      throw new Error("Invalid private derivative identity.");
    }
    derivativePath = path;
    // A lost DB response can follow a committed promotion. Keep that derivative
    // private for reconciliation instead of deleting a potentially linked file.
    promotionUnconfirmed = true;
    const promoted = await port.completeSafe(job.photoId, {
      originalSha256: candidate.originalSha256,
      derivativePath,
      previewMime: candidate.previewMime,
      scannerVersion: candidate.scannerVersion,
      moderationModel: candidate.moderationModel,
      screenedAt: candidate.screenedAt,
    });
    promotionUnconfirmed = false;
    if (promoted !== true) {
      throw new Error("Database refused scanned-image promotion.");
    }
    return "screened";
  } catch (error) {
    if (promotionUnconfirmed) throw new Error("Private photo promotion requires reconciliation.");
    let cleanupFailed = false;
    if (derivativePath) {
      try { await port.deleteSafeDerivative(derivativePath); }
      catch { cleanupFailed = true; }
    }
    const reason = error instanceof PhotoSafetyQuarantine ? error.reason : "screening_or_storage_failure";
    try { await port.quarantine(job.photoId, reason); }
    catch { throw new Error("Private photo quarantine could not be confirmed."); }
    if (cleanupFailed) throw new Error("Private photo preview cleanup requires reconciliation.");
    return "quarantined";
  }
}
