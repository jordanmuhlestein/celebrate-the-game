import "server-only";

/** Email notifications deliberately contain no user-generated content or contributor PII. */
const EDITOR_URL = "https://editor.celebratethegame.org/admin";
const FROM_DOMAIN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
type SendParams = { subject: string; text: string; idempotencyKey: string };

export function mailIsConfigured(env: NodeJS.ProcessEnv = process.env) {
  return env.CTG_EDITOR_NOTIFICATIONS_ENABLED === "1" &&
    env.VERCEL_ENV === "production" &&
    Boolean((env.CTG_EDITOR_RESEND_API_KEY || env.RESEND_API_KEY)?.startsWith("re_")) &&
    Boolean(env.CTG_EDITOR_EMAIL_TO && FROM_DOMAIN.test(env.CTG_EDITOR_EMAIL_TO)) &&
    Boolean(env.CTG_EDITOR_EMAIL_FROM && FROM_DOMAIN.test(env.CTG_EDITOR_EMAIL_FROM));
}

export async function sendEditorialEmail({ subject, text, idempotencyKey }: SendParams): Promise<boolean> {
  if (!mailIsConfigured()) return false;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${(process.env.CTG_EDITOR_RESEND_API_KEY || process.env.RESEND_API_KEY)}`,
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
      },
      body: JSON.stringify({
        from: process.env.CTG_EDITOR_EMAIL_FROM,
        to: [process.env.CTG_EDITOR_EMAIL_TO],
        subject,
        text,
      }),
    });
    if (!response.ok) throw new Error("Email provider refused the request");
    return true;
  } finally {
    clearTimeout(timeout);
  }
}

/** Errors must not interfere with a successfully stored community submission. */
export async function notifyNewContribution(id: string): Promise<void> {
  if (!mailIsConfigured()) return;
  try {
    await sendEditorialEmail({
      subject: "Celebrate The Game — new contribution to review",
      text: `A new contribution is waiting in the private Celebrate The Game editorial queue.\n\nReview securely: ${EDITOR_URL}\n\nNo submission has been automatically published.\n`,
      idempotencyKey: `ctg-new-${id}`,
    });
  } catch {
    // Never log email addresses, access keys, contribution contents, or the receipt token.
    console.error("CTG editor notification delivery failed");
  }
}

export type QueueItemForDigest = { status: string; received_at: string };
export function summarizeEditorialQueue(items: QueueItemForDigest[], now: Date) {
  const weekAgo = now.getTime() - 7 * 86400000;
  const awaiting = items.filter(i => i.status === "received" || i.status === "ready_for_review").length;
  const followUp = items.filter(i => i.status === "research" || i.status === "needs_information").length;
  const drafting = items.filter(i => i.status === "approved_for_draft").length;
  const newThisWeek = items.filter(i => {
    const timestamp = Date.parse(i.received_at);
    return Number.isFinite(timestamp) && timestamp >= weekAgo && timestamp <= now.getTime();
  }).length;
  return { awaiting, followUp, drafting, newThisWeek };
}
