import { DateTime } from 'luxon';

// Entities hold `Date` objects on the backend; ISO strings are also accepted.
export function parseDateFromISO(date: Date | string): DateTime {
  if (!date) return DateTime.invalid('empty date');
  return date instanceof Date
    ? DateTime.fromJSDate(date)
    : DateTime.fromISO(date);
}
