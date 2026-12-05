import "server-only";

/**
 * Operational gate for a future private photo worker.
 * Configuration is only a necessary prerequisite, NEVER proof that any
 * screening provider is qualified, online, or legally approved.
 *
 * A separate deployment review must verify actual agreements, isolated
 * workers, provider responses, reporting duties and abuse tests.
 * This module issues no upload grants and creates no public endpoint.
 */
export type PhotoProviderReadiness = Readonly<{
  readyForPrivateIntegrationTest: boolean;
  blockers: readonly string[];
}>;

export function evaluatePhotoProviderReadiness(
  env: Readonly<Record<string, string | undefined>>,
): PhotoProviderReadiness {
  const blockers: string[] = [];
  if (env.CTG_PHOTO_UPLOADS_ENABLED !== "0") {
    blockers.push("Public photograph uploads must remain explicitly disabled.");
  }
  if (env.CTG_PHOTO_SPECIALIZED_ACCESS_APPROVED !== "1") {
    blockers.push("Specialized child-safety provider approval is not verified.");
  }
  if (!env.CTG_PHOTO_SPECIALIZED_API_KEY ||
      env.CTG_PHOTO_SPECIALIZED_API_KEY.length < 20) {
    blockers.push("Dedicated specialized screening credentials are missing.");
  }
  if (env.CTG_PHOTO_KNOWN_IMAGE_MATCHING_APPROVED !== "1") {
    blockers.push("Known-image safety matching access is not verified.");
  }
  if (env.CTG_PHOTO_MALWARE_WORKER_VERIFIED !== "1") {
    blockers.push("Isolated malware scanner has not passed operational verification.");
  }
  if (env.CTG_PHOTO_REPORTING_PROCEDURE_APPROVED !== "1") {
    blockers.push("Legal escalation and reporting procedures have not been approved.");
  }
  if (env.CTG_PHOTO_PRIVATE_WORKER_VERIFIED !== "1") {
    blockers.push("Private worker storage permissions and failure handling are not verified.");
  }
  return Object.freeze({
    readyForPrivateIntegrationTest: blockers.length === 0,
    blockers: Object.freeze(blockers),
  });
}
