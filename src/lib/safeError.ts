/**
 * Converts backend / database errors into safe, human messages.
 * Full detail stays in the console; users never see schema, policy or
 * constraint names.
 */
export function safeErrorMessage(error: unknown, action = "complete that action"): string {
  if (import.meta.env.DEV) console.error(`[${action}]`, error);
  else console.error(`[${action}] request failed`);

  const raw = typeof error === "string" ? error : (error as { message?: string } | null)?.message ?? "";
  const code = (error as { code?: string } | null)?.code ?? "";
  const message = raw.toLowerCase();

  if (code === "23505" || message.includes("duplicate")) return "That record already exists.";
  if (code === "42501" || message.includes("permission") || message.includes("policy")) {
    return "You don't have permission to do that.";
  }
  if (message.includes("foreign key")) return "That item is linked to other records and can't be changed.";
  if (message.includes("check constraint") || message.includes("violates") || message.includes("invalid input")) {
    return "Some of the details you entered aren't valid. Please review and try again.";
  }
  if (message.includes("too long") || message.includes("value too long")) return "That text is too long.";
  if (message.includes("network") || message.includes("fetch") || message.includes("timeout")) {
    return "Connection issue. Check your internet and try again.";
  }
  if (message.includes("jwt") || message.includes("session") || message.includes("unauthor")) {
    return "Your session expired. Please sign in again.";
  }
  if (message.includes("rate limit") || code === "429") return "Too many requests. Please wait a moment and retry.";

  return `Couldn't ${action}. Please try again, or contact support if it keeps happening.`;
}
