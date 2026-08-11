/**
 * Shared input limits for user-submitted text.
 * Mirrors the CHECK constraints enforced in the database so users get a clear
 * message before a write is attempted, and abuse is still blocked server-side.
 */
export const FIELD_LIMITS = {
  name: 120,
  collegeName: 200,
  problemTitle: 200,
  problemNotes: 10000,
  routineTitle: 200,
  routineDescription: 2000,
  taskTitle: 200,
} as const;

/**
 * Returns an error message when `value` is empty (and required) or too long.
 * Returns null when the value is acceptable.
 */
export function checkText(
  value: string,
  label: string,
  max: number,
  opts: { required?: boolean } = {},
): string | null {
  const trimmed = value.trim();
  if (opts.required && !trimmed) return `${label} is required.`;
  if (trimmed.length > max) return `${label} must be ${max} characters or fewer.`;
  return null;
}

/** Returns the first validation error from a list of checks, or null. */
export function firstError(...errors: (string | null)[]): string | null {
  return errors.find((e) => e !== null) ?? null;
}
