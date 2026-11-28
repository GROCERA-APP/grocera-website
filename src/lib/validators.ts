/**
 * Validate an email address.
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate a phone number (basic international format).
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^\+?[\d\s\-()]{7,15}$/;
  return phoneRegex.test(phone);
}

/**
 * Check if a string is non-empty after trimming.
 */
export function isNonEmpty(value: string): boolean {
  return value.trim().length > 0;
}

/**
 * Validate a required field and return an error message or null.
 */
export function validateRequired(
  value: string,
  fieldName: string
): string | null {
  return isNonEmpty(value) ? null : `${fieldName} is required.`;
}
