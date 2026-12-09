import "server-only";

import { randomBytes } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { inspectPhotoBytes } from "./photo-file-validation";
import { evaluatePhotoProviderReadiness } from "./photo-provider-readiness";
import type { PrivatePhotoJobPort } from "./photo-private-worker";

/**
 * This is NOT a running worker or an API route. It can only be constructed in
 * a trusted server-side process, for the ISOLATED contributor project, after
 * the founder explicitly verifies real providers and the legal procedures.
 * No secrets are stored in source control or passed to a browser.
 */
const CONTRIBUTOR_PROJECT_URL = "https://wkgyajmdxygnbfwxdgrz.supabase.co";
const CONTENT_PROJECT_REF = "uvyojkqnuaxxellhomsp";
const RAW_BUCKET = "ctg-fan-photo-quarantine" as const;
const PREVIEW_BUCKET = "ctg-fan-photo-safe-previews" as const;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const SAFE_PATH = /^safe\/[0-9a-f-]{36}\/[A-Za-z0-9_-]+\.webp$/;
const ORIGINAL_PATH = /^quarantine\/([0-9a-f-]{36})\/([0-9a-f-]{36})\.(jpg|png|webp)$/;
const MIME_EXTENSION = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const;


type PhotoRow = {
  photo_id: string;
  submission_id: string | null;
  object_path: string;
  reported_mime_type: string;
  reported_size_bytes: number;
  screening_state: string;
  screening_details: Record<string, unknown>;
};
type PhotoLicenseRow = {
  photo_id: string;
  photo_sha256: string;
  website_editorial: boolean;
  consent_attested: boolean;
};
type WithdrawalRow = { photo_id: string };
type PhotoReservationRow = {
  photo_id: string;
  submission_id: string;
  object_path: string;
  state: string;
  received_sha256: string | null;
};

type PhotoWorkerDatabase = {
  public: {
    Tables: {
      ctg_photo_submissions: {
        Row: PhotoRow;
        Insert: PhotoRow;
        Update: Partial<PhotoRow>;
        Relationships: [];
      };
      ctg_photo_license_acceptances: {
        Row: PhotoLicenseRow;
        Insert: PhotoLicenseRow;
        Update: Partial<PhotoLicenseRow>;
        Relationships: [];
      };
      ctg_photo_rights_withdrawals: {
        Row: WithdrawalRow;
        Insert: WithdrawalRow;
        Update: Partial<WithdrawalRow>;
        Relationships: [];
      };
      ctg_photo_upload_reservations: {
        Row: PhotoReservationRow;
        Insert: PhotoReservationRow;
        Update: Partial<PhotoReservationRow>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      ctg_pilot_promote_scanned_photo: {
        Args: {
          p_photo_id: string;
          p_original_sha256: string;
          p_derivative_path: string;
          p_scanner_version: string;
          p_moderation_model: string;
          p_scanned_at: string;
        };
        Returns: boolean;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

type WorkerDb = SupabaseClient<PhotoWorkerDatabase>;


function bindOnePhotoJobPort(db: WorkerDb): PrivatePhotoJobPort {
  // One adapter per job. This prevents sharing a claimed-photo identity
  // between concurrent worker invocations.
  let claimedPhotoId: string | null = null;
  const requireClaim = (photoId: string) => {
    if (!claimedPhotoId || photoId !== claimedPhotoId) {
      throw new Error("This private photo job has not been claimed.");
    }
  };

  return {
    async claim(photoId) {
      if (!UUID.test(photoId) || claimedPhotoId !== null) {
        throw new Error("Invalid or reused photo job claim.");
      }
      // One atomic compare-and-swap; a competing worker receives zero rows.
      const { data, error } = await db.from("ctg_photo_submissions")
        .update({ screening_state: "scanning" })
        .eq("photo_id", photoId)
        .eq("screening_state", "awaiting_scan")
        .select("photo_id")
        .maybeSingle();
      if (error) throw new Error("Private photo claim unavailable.");
      if (!data) return false;
      if (data.photo_id !== photoId) {
        throw new Error("Private photo claim did not match requested identity.");
      }
      claimedPhotoId = photoId;
      return true;
    },

    async readOriginal(photoId) {
      requireClaim(photoId);
      const { data: row, error: rowError } = await db.from("ctg_photo_submissions")
        .select("submission_id,object_path,reported_mime_type,reported_size_bytes,screening_state")
        .eq("photo_id", photoId).single();
      if (rowError || !row || row.screening_state !== "scanning" ||
          typeof row.object_path !== "string") {
        throw new Error("Claimed photo is missing or unavailable.");
      }
      const match = ORIGINAL_PATH.exec(row.object_path);
      const mime = row.reported_mime_type;
      if (!match || match[2] !== photoId ||
          !["image/jpeg", "image/png", "image/webp"].includes(mime) ||
          match[3] !== MIME_EXTENSION[mime as keyof typeof MIME_EXTENSION]) {
        throw new Error("Untrusted original storage path.");
      }

      // Legacy pilot photos carry a linked contributor submission ID.
      // New account-free verified uploads deliberately store that ID only in
      // the private, service-role reservation record, not public submission
      // metadata. Without this check they would be impossible to scan.
      let directUploadDigest: string | null = null;
      if (row.submission_id === null) {
        const { data: reservation, error: reservationError } = await db
          .from("ctg_photo_upload_reservations")
          .select("photo_id,submission_id,object_path,state,received_sha256")
          .eq("photo_id", photoId)
          .eq("state", "stored")
          .maybeSingle();
        if (reservationError || !reservation ||
            reservation.photo_id !== photoId ||
            reservation.submission_id !== match[1] ||
            reservation.object_path !== row.object_path ||
            !/^[a-f0-9]{64}$/.test(reservation.received_sha256 || "")) {
          throw new Error("Verified private direct-upload receipt is missing.");
        }
        directUploadDigest = reservation.received_sha256;
      } else if (!UUID.test(row.submission_id) ||
                 match[1] !== row.submission_id) {
        throw new Error("Original does not match its private submission.");
      }

      const { data, error } = await db.storage.from(RAW_BUCKET).download(row.object_path);
      if (error || !data) throw new Error("Private original could not be read.");
      if (data.size < 1 || data.size > 10 * 1024 * 1024 ||
          data.size !== Number(row.reported_size_bytes)) {
        throw new Error("Original byte size did not match the private intake record.");
      }
      const original = Buffer.from(await data.arrayBuffer());
      const inspected = inspectPhotoBytes(original, mime);
      if (directUploadDigest && inspected.sha256 !== directUploadDigest) {
        throw new Error("Private original no longer matches the verified upload receipt.");
      }
      return original;
    },

    async hasMatchingLicense(photoId, sha256) {
      requireClaim(photoId);
      const { data: license, error } = await db.from("ctg_photo_license_acceptances")
        .select("photo_id").eq("photo_id", photoId)
        .eq("photo_sha256", sha256).eq("website_editorial", true)
        .eq("consent_attested", true).maybeSingle();
      if (error || !license || license.photo_id !== photoId) return false;
      const { data: withdrawals, error: withdrawnError } = await db
        .from("ctg_photo_rights_withdrawals").select("photo_id")
        .eq("photo_id", photoId).limit(1);
      return !withdrawnError && Array.isArray(withdrawals) && withdrawals.length === 0;
    },

    async writeSafeDerivative(photoId, bytes) {
      requireClaim(photoId);
      if (!Buffer.isBuffer(bytes) || bytes.length < 1 ||
          bytes.length > 2 * 1024 * 1024) {
        throw new Error("Invalid sanitized derivative.");
      }
      inspectPhotoBytes(bytes, "image/webp");
      const path = `safe/${photoId}/${randomBytes(18).toString("base64url")}.webp`;
      const { error } = await db.storage.from(PREVIEW_BUCKET).upload(path, bytes, {
        contentType: "image/webp",
        cacheControl: "0",
        upsert: false,
      });
      if (error) throw new Error("Private sanitized preview could not be stored.");
      return path;
    },

    async completeSafe(photoId, details) {
      requireClaim(photoId);
      if (!SAFE_PATH.test(details.derivativePath) ||
          !details.derivativePath.startsWith(`safe/${photoId}/`) ||
          details.previewMime !== "image/webp") return false;
      const { data, error } = await db.rpc("ctg_pilot_promote_scanned_photo", {
        p_photo_id: photoId,
        p_original_sha256: details.originalSha256,
        p_derivative_path: details.derivativePath,
        p_scanner_version: details.scannerVersion,
        p_moderation_model: details.moderationModel,
        p_scanned_at: details.screenedAt,
      });
      if (error || typeof data !== "boolean") {
        throw new Error("Private photo promotion could not be confirmed.");
      }
      return data;
    },

    async deleteSafeDerivative(path) {
      if (!claimedPhotoId || !SAFE_PATH.test(path) ||
          !path.startsWith(`safe/${claimedPhotoId}/`)) {
        throw new Error("Refusing to remove unrelated storage objects.");
      }
      const { error } = await db.storage.from(PREVIEW_BUCKET).remove([path]);
      if (error) throw new Error("Sanitized preview cleanup failed.");
    },

    async quarantine(photoId, reason) {
      requireClaim(photoId);
      const { data, error } = await db.from("ctg_photo_submissions")
        .update({
          screening_state: "quarantined",
          screening_details: { reason },
        })
        .eq("photo_id", photoId)
        .eq("screening_state", "scanning")
        .select("photo_id")
        .maybeSingle();
      if (error || data?.photo_id !== photoId) {
        throw new Error("Failed to quarantine claimed photo.");
      }
    },
  };
}

/**
 * Development-only constructor, with no way to use the public site content DB.
 * This readiness check is NOT evidence that the configured scanners truly ran;
 * deploying a worker still requires separate qualified-provider verification.
 */
export function createDevelopmentPrivatePhotoPort(
  env: Readonly<Record<string, string | undefined>> = process.env,
  injectedClient?: WorkerDb,
): PrivatePhotoJobPort {
  if (env.CTG_CONTRIBUTE_DB_URL !== CONTRIBUTOR_PROJECT_URL ||
      env.CTG_CONTRIBUTE_DB_URL.includes(CONTENT_PROJECT_REF) ||
      !env.CTG_CONTRIBUTE_DB_SECRET_KEY ||
      env.CTG_CONTRIBUTE_DB_SECRET_KEY.length < 30 ||
      env.CTG_PHOTO_PRIVATE_PORT_ENABLED !== "1" ||
      !evaluatePhotoProviderReadiness(env).readyForPrivateIntegrationTest) {
    throw new Error("Private photograph worker integration is disabled.");
  }
  const db = injectedClient ?? createClient<PhotoWorkerDatabase>(
    CONTRIBUTOR_PROJECT_URL, env.CTG_CONTRIBUTE_DB_SECRET_KEY,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
  return bindOnePhotoJobPort(db);
}
