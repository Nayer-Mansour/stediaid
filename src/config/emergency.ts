/**
 * Decides which number the call button dials.
 *
 * SAFETY RULE: a development build must never dial a real emergency number.
 * - Release builds (__DEV__ is false) dial 999.
 * - Development builds (__DEV__ is true) dial EXPO_PUBLIC_TEST_DIAL_NUMBER,
 *   which you set in a .env.local file (see .env.example). If it is missing,
 *   or set to an emergency number by mistake, nothing is dialled.
 */

const REAL_EMERGENCY_NUMBER = '999';

/** Numbers that must never be dialled while testing. */
const BLOCKED_TEST_NUMBERS = new Set(['999', '112', '911']);

/** True in development builds. Screens use it to show a "test mode" banner. */
export const IS_TEST_MODE = __DEV__;

/** Keeps only digits and a leading "+", e.g. "07700 900123" -> "07700900123". */
function normalise(phoneNumber: string): string {
  return phoneNumber.replace(/(?!^\+)[^\d]/g, '');
}

/**
 * Returns the number to dial, or null if nothing safe is configured.
 */
export function getDialNumber(): string | null {
  if (!IS_TEST_MODE) {
    return REAL_EMERGENCY_NUMBER;
  }

  // Expo copies EXPO_PUBLIC_ variables into the app when it is bundled.
  // It must be written out in full like this for that to work.
  const configured = process.env.EXPO_PUBLIC_TEST_DIAL_NUMBER;
  if (!configured) {
    return null;
  }

  const testNumber = normalise(configured);
  if (testNumber.length === 0 || BLOCKED_TEST_NUMBERS.has(testNumber)) {
    return null;
  }
  return testNumber;
}
