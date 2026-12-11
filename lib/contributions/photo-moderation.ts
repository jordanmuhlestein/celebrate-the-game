import "server-only";

/**
 * General image moderation adapter. NEVER call with a photograph known or
 * suspected to depict child sexual abuse. A separate qualified screening /
 * escalation service must make that determination before this function.
 *
 * The returned policy decision is NOT equivalent to a completed malware scan,
 * file validation, sanitization, or permission approval.
 */
export type ImageModerationDecision = Readonly<{
  status: "passed" | "quarantined";
  model: string;
  categories: Record<string, boolean>;
  inspectedAt: string;
}>;

const BLOCKED_CATEGORIES = [
  "sexual", "sexual/minors", "violence/graphic", "self-harm",
  "self-harm/intent", "self-harm/instructions",
] as const;

export async function moderateScreenedImage(
  imageBytes: Buffer,
  mime: "image/jpeg" | "image/png" | "image/webp",
  options: { illegalContentPrecheck: "cleared"; apiKey: string },
): Promise<ImageModerationDecision> {
  // TypeScript is not a trust boundary: all checks below are runtime checks.
  if (options?.illegalContentPrecheck !== "cleared") {
    throw new Error("Qualified illegal-content screening has not cleared this image.");
  }
  if (!options.apiKey || !imageBytes || imageBytes.length < 1 ||
      imageBytes.length > 10 * 1024 * 1024 ||
      !["image/jpeg", "image/png", "image/webp"].includes(mime)) {
    throw new Error("Image moderation configuration or input is invalid.");
  }
  const response = await fetch("https://api.openai.com/v1/moderations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${options.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "omni-moderation-latest",
      input: [{
        type: "image_url",
        image_url: { url: `data:${mime};base64,${imageBytes.toString("base64")}` },
      }],
    }),
    signal: AbortSignal.timeout(15000),
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("Image moderation unavailable; keep in quarantine.");
  }
  const json: unknown = await response.json();
  if (!json || typeof json !== "object") throw new Error("Invalid moderation response.");
  const payload = json as { results?: unknown; model?: unknown };
  const candidate = Array.isArray(payload.results) ? payload.results[0] : null;
  if (!candidate || typeof candidate !== "object") {
    throw new Error("Missing moderation decision.");
  }
  const result = candidate as { flagged?: unknown; categories?: unknown };
  if (typeof result.flagged !== "boolean" ||
      !result.categories || typeof result.categories !== "object") {
    throw new Error("Malformed moderation decision.");
  }
  const categories = result.categories as Record<string, unknown>;
  if (BLOCKED_CATEGORIES.some(key => typeof categories[key] !== "boolean")) {
    throw new Error("Missing required moderation category; image remains quarantined.");
  }
  if (Object.values(categories).some(value => typeof value !== "boolean")) {
    throw new Error("Unexpected moderation category data.");
  }
  const blocked = result.flagged || BLOCKED_CATEGORIES.some(key => categories[key] === true);
  return {
    status: blocked ? "quarantined" : "passed",
    model: typeof payload.model === "string" ? payload.model : "omni-moderation-latest",
    categories: categories as Record<string, boolean>,
    inspectedAt: new Date().toISOString(),
  };
}
