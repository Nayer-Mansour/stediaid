/**
 * Decides which number the call button dials.
 *
 * SAFETY RULE: a development build must never dial a real emergency number.
 * - Release builds (__DEV__ is false) dial 999.
 * - Development builds (__DEV__ is true) dial EXPO_PUBLIC_TEST_DIAL_NUMBER,
 *   which you set in a .env.local file (see .env.example). If it is missing,
 *   or set to an emergency number by mistake, nothing is dialled.
 *
 * The decision itself is in resolveDialNumber, a plain function with no
 * global inputs, so it can be unit tested (see __tests__/emergency.test.ts).
 */

const REAL_EMERGENCY_NUMBER = '999';

/** Numbers that must never be dialled while testing (compared as digits only). */
const BLOCKED_TEST_NUMBERS = new Set(['999', '112', '911']);

/** True in development builds. Screens use it to show a "test mode" banner. */
export const IS_TEST_MODE = __DEV__;

/** Keeps only digits and a leading "+", e.g. "07700 900123" -> "07700900123". */
export function normalisePhoneNumber(phoneNumber: string): string {
  return phoneNumber.trim().replace(/(?!^\+)[^\d]/g, '');
}

/**
 * Returns the number to dial, or null if nothing safe is configured.
 *
 * @param isTestMode true in development builds
 * @param configuredTestNumber the value of EXPO_PUBLIC_TEST_DIAL_NUMBER
 */
export function resolveDialNumber(
  isTestMode: boolean,
  configuredTestNumber: string | undefined,
): string | null {
  if (!isTestMode) {
    return REAL_EMERGENCY_NUMBER;
  }
  if (!configuredTestNumber) {
    return null;
  }

  const testNumber = normalisePhoneNumber(configuredTestNumber);
  const digitsOnly = testNumber.replace('+', '');

  // Reject anything with no digits, and any emergency number, including one
  // written with a "+" in front (e.g. "+999"), which would otherwise slip past.
  if (digitsOnly.length === 0 || BLOCKED_TEST_NUMBERS.has(digitsOnly)) {
    return null;
  }
  return testNumber;
}

/** The number the call button should dial right now, or null for none. */
export function getDialNumber(): string | null {
  // Expo copies EXPO_PUBLIC_ variables into the app when it is bundled.
  // It must be written out in full like this for that to work.
  return resolveDialNumber(IS_TEST_MODE, process.env.EXPO_PUBLIC_TEST_DIAL_NUMBER);
}
