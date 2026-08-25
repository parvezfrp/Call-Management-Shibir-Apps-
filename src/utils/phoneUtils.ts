/**
 * Utility functions for phone number normalization, validation, and tel: URI generation.
 */

// Bengali to English digit mapping
const BENGALI_DIGITS_MAP: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9'
};

/**
 * Convert any Bengali digits to English ASCII digits
 */
export function convertBengaliDigits(input: string): string {
  if (!input) return '';
  return input.replace(/[০-৯]/g, match => BENGALI_DIGITS_MAP[match] || match);
}

/**
 * Normalizes a phone number for telephone URI scheme:
 * - Converts Bengali numerals to English numerals
 * - Preserves leading '+' if international
 * - Strips unnecessary spaces, hyphens, parentheses, and punctuation
 * - Preserves leading zero for Bangladeshi local numbers
 * - Handles 10-digit BD numbers from Excel that dropped the leading 0 (e.g., 1700123456 -> 01700123456)
 */
export function normalizePhoneNumber(raw: string | undefined | null): string {
  if (!raw) return '';

  let str = convertBengaliDigits(String(raw).trim());

  // Check if it starts with '+'
  const hasPlus = str.startsWith('+');

  // Strip all non-digit characters except leading '+'
  const digitsOnly = str.replace(/\D/g, '');

  if (!digitsOnly) return '';

  // If had '+' prefix
  if (hasPlus) {
    return `+${digitsOnly}`;
  }

  // If raw begins with 880 (e.g. 8801700111222 without +)
  if (digitsOnly.startsWith('880') && digitsOnly.length === 13) {
    return `+${digitsOnly}`;
  }

  // If 10 digits starting with 1 (e.g. 1700111222 from Excel stripping leading 0)
  if (digitsOnly.length === 10 && digitsOnly.startsWith('1')) {
    return `0${digitsOnly}`;
  }

  // If standard 11-digit local number (e.g. 01700111222)
  if (digitsOnly.startsWith('0')) {
    return digitsOnly;
  }

  return digitsOnly;
}

/**
 * Checks if a phone number string is valid and dialable
 */
export function isValidPhoneNumber(raw: string | undefined | null): boolean {
  if (!raw) return false;
  
  const normalized = normalizePhoneNumber(raw);
  if (!normalized) return false;

  // Bangladeshi 11-digit mobile (e.g., 01700111222, 018..., 019..., 013..., 014..., 015..., 016...)
  if (/^01[3-9]\d{8}$/.test(normalized)) {
    return true;
  }

  // Bangladeshi international format (e.g., +8801700111222)
  if (/^\+8801[3-9]\d{8}$/.test(normalized)) {
    return true;
  }

  // Generic dialable telephone numbers (between 5 and 15 digits)
  const digitsCount = normalized.replace(/\D/g, '').length;
  return digitsCount >= 5 && digitsCount <= 16;
}

/**
 * Generates a safe tel: URI scheme
 */
export function getTelUri(raw: string | undefined | null): string {
  const normalized = normalizePhoneNumber(raw);
  if (!normalized) return '';
  return `tel:${normalized}`;
}
