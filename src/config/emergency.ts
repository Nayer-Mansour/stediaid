/**
 * Decides which number the call button dials.
 *
 * SAFETY RULE: the app is in TEST MODE unless it is explicitly built as the
 * real release. Test mode never dials an emergency number.
 * - Test mode dials EXPO_PUBLIC_TEST_DIAL_NUMBER, which you set in a
 *   .env.development.local file (see .env.example). If it is missing, or set to an
 *   emergency number by mistake, nothing is dialled.
 * - Only a non-development build with EXPO_PUBLIC_RELEASE_BUILD=true dials 999.
 *
 * Why test mode is the default: shared previews (EAS Update, TestFlight) are
 * not development builds, so "dial 999 unless in development" would make a
 * demo copy call the real emergency services. Defaulting to test mode means
 * forgetting a setting fails safe.
 *
 * The decisions are plain functions with no global inputs, so they can be
 * unit tested (see __tests__/emergency.test.ts).
 */

const REAL_EMERGENCY_NUMBER = '999';

/** Numbers that must never be dialled while testing (compared as digits only). */
const BLOCKED_TEST_NUMBERS = new Set(['999', '112', '911']);

/**
 * True unless this is the real release: a non-development build with the
 * release flag set to exactly "true". Anything else, including a missing or
 * misspelt flag, means test mode.
 */
export function resolveIsTestMode(
  isDevelopmentBuild: boolean,
  releaseFlag: string | undefined,
): boolean {
  return isDevelopmentBuild || releaseFlag !== 'true';
}

/** Screens use this to show the "test mode" banner. */
export const IS_TEST_MODE = resolveIsTestMode(
  __DEV__,
  // Written out in full so Expo can copy it into the app when bundling.
  process.env.EXPO_PUBLIC_RELEASE_BUILD,
);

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
