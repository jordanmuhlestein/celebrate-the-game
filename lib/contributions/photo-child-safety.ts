import "server-only";

/**
 * Requires approved-organization access to OpenAI CSAM classifier.
 * The legal/safety workflow must separately decide which still images can
 * lawfully be submitted; known CSAM must NEVER be sent to this endpoint.
 * Does not replace PhotoDNA/known-image hash matching or malware screening.
 * Return "quarantine" on any positive signal; never expose flagged images.
 */
export async function screenPotentialChildAbuseImage(
  original: Buffer,
  mime: "image/jpeg" | "image/png" | "image/webp",
  options: { apiKey: string; organizationApproved: boolean },
): Promise<"cleared" | "quarantine"> {
  if (!options?.organizationApproved || !options.apiKey ||
      options.apiKey.length < 8) {
    throw new Error("Approved child-safety classifier access is not configured.");
  }
  if (!Buffer.isBuffer(original) || original.byteLength < 1 ||
      original.byteLength > 10 * 1024 * 1024 ||
      !["image/jpeg", "image/png", "image/webp"].includes(mime)) {
    throw new Error("Child-safety image input is invalid.");
  }
  const response = await fetch("https://api.openai.com/v1/moderations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${options.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "omni-moderation-csam-latest",
      input: [{
        type: "image_url",
        image_url: { url: `data:${mime};base64,${original.toString("base64")}` },
      }],
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error("Child-safety classifier unavailable; quarantine.");
  const payload: unknown = await response.json();
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error("Malformed child-safety classifier result.");
  }
  const parsed = payload as { model?: unknown; results?: unknown };
  if (parsed.model !== "omni-moderation-csam-latest" ||
      !Array.isArray(parsed.results) || parsed.results.length !== 1) {
    throw new Error("Wrong child-safety classifier model or result count.");
  }
  const result = parsed.results[0] as Record<string, unknown> | null;
  if (!result || typeof result.flagged !== "boolean" ||
      !result.categories || typeof result.categories !== "object") {
    throw new Error("Missing child-safety classifier evidence.");
  }
  const flags = result.categories as Record<string, unknown>;
  if (typeof flags["likely-csam"] !== "boolean" ||
      typeof flags["likely-csam/gen-ai"] !== "boolean") {
    throw new Error("Incomplete child-safety classifier result.");
  }
  return result.flagged || flags["likely-csam"] || flags["likely-csam/gen-ai"]
    ? "quarantine" : "cleared";
}
