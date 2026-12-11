/**
 * Source-of-truth rules for the future founder-controlled fan photo launch.
 * This module has no public route or privileged Supabase client.
 *
 * Founder-only endpoints must read settings server-side and verify the founder
 * identity before modifying them. Intake must enforce this policy on the server,
 * never on counts, verification claims, or settings supplied by the browser.
 */
export type PhotoSubmissionMode = "controlled" | "open";
export type PhotoLaunchSettings = Readonly<{
  mode: PhotoSubmissionMode;
  paused: boolean;
  weeklyLimit: number;
  maxPerSubmission: number;
}>;

export const DEFAULT_PHOTO_LAUNCH_SETTINGS: PhotoLaunchSettings = Object.freeze({
  mode: "controlled",
  paused: true, // Never accidentally start accepting public images after deployment.
  weeklyLimit: 3,
  maxPerSubmission: 3,
});

export function validatePhotoLaunchSettings(input: unknown): PhotoLaunchSettings {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("Photograph submissions are not configured.");
  }
  const value = input as Record<string, unknown>;
  if (!["controlled", "open"].includes(String(value.mode)) ||
      typeof value.paused !== "boolean" ||
      value.weeklyLimit !== 3 || value.maxPerSubmission !== 3) {
    throw new Error("Invalid photo submission settings.");
  }
  return Object.freeze({
    mode: value.mode as PhotoSubmissionMode,
    paused: value.paused,
    weeklyLimit: 3,
    maxPerSubmission: 3,
  });
}

export type PhotoIntakeGateInput = Readonly<{
  settings: unknown;
  verifiedEmail: boolean;
  safetyWorkerReady: boolean;
  abuseChecksPassed: boolean;
  currentSevenDayPhotoCount: number;
  requestedPhotoCount: number;
}>;

export type PhotoIntakeDecision = Readonly<{
  allowed: boolean;
  reason: "allowed" | "not_configured" | "paused" | "verification_required" |
    "safety_unavailable" | "abuse_blocked" | "invalid_count" | "weekly_limit";
}>;

/** A fail-closed decision; no side effects, no upload grants. */
export function evaluatePhotoIntakeGate(input: PhotoIntakeGateInput): PhotoIntakeDecision {
  let settings: PhotoLaunchSettings;
  try {
    settings = validatePhotoLaunchSettings(input.settings);
  } catch {
    return { allowed: false, reason: "not_configured" };
  }
  if (settings.paused) return { allowed: false, reason: "paused" };
  if (input.verifiedEmail !== true) return { allowed: false, reason: "verification_required" };
  if (input.safetyWorkerReady !== true) return { allowed: false, reason: "safety_unavailable" };
  if (input.abuseChecksPassed !== true) return { allowed: false, reason: "abuse_blocked" };
  const count = input.currentSevenDayPhotoCount;
  const requested = input.requestedPhotoCount;
  if (!Number.isSafeInteger(count) || count < 0 ||
      !Number.isSafeInteger(requested) || requested < 1 ||
      requested > settings.maxPerSubmission) {
    return { allowed: false, reason: "invalid_count" };
  }
  if (settings.mode === "controlled" && count + requested > settings.weeklyLimit) {
    return { allowed: false, reason: "weekly_limit" };
  }
  return { allowed: true, reason: "allowed" };
}
