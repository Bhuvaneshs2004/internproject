/**
 * Joins class names conditionally, filtering out falsy values.
 * Lightweight alternative to the `clsx` package.
 */
export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Splits a string into an array of words, preserving spaces as
 * separate tokens so layout-aware animations can target words only.
 */
export function splitWords(text: string): string[] {
  return text.split(" ");
}

/**
 * Basic email format check for client-side form validation.
 * Not exhaustive — server-side validation should still apply
 * if this form is ever wired to a real backend.
 */
export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/**
 * Clamp a number between a min and max value.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
