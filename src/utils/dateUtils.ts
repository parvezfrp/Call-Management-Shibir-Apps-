/**
 * Utility functions for Bengali date and time formatting
 */

const BENGALI_MONTHS = [
  'জানুয়ারি',
  'ফেব্রুয়ারি',
  'মার্চ',
  'এপ্রিল',
  'মে',
  'জুন',
  'জুলাই',
  'আগস্ট',
  'সেপ্টেম্বর',
  'অক্টোবর',
  'নভেম্বর',
  'ডিসেম্বর'
];

/**
 * Format date into "25 আগস্ট 2026, 7:30 PM" format
 */
export function formatCallDateTime(dateInput?: string | number | Date | null): string {
  if (!dateInput) return '';

  const date = new Date(dateInput);
  if (isNaN(date.getTime())) return '';

  const day = date.getDate();
  const month = BENGALI_MONTHS[date.getMonth()];
  const year = date.getFullYear();

  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12;
  hours = hours ? hours : 12; // 0 becomes 12

  return `${day} ${month} ${year}, ${hours}:${minutes} ${ampm}`;
}

/**
 * Gets the current timestamp formatted as call date-time string
 */
export function getCurrentCallDateTime(): string {
  return formatCallDateTime(new Date());
}
