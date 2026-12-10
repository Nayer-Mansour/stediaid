/**
 * Turns raw location data into text that's easy to read out to a call
 * handler. Kept free of React and expo-location so it can be unit tested.
 */

/** The address fields we use. expo-location returns these (and more). */
export type AddressParts = {
  name?: string | null;
  streetNumber?: string | null;
  street?: string | null;
  district?: string | null;
  city?: string | null;
  postalCode?: string | null;
};

/**
 * Builds a short address, e.g. "10 Oxford Road, Manchester, M13 9PL".
 * Returns null if there's nothing useful to show.
 */
export function formatAddress(parts: AddressParts): string | null {
  const clean = (value?: string | null) => value?.trim() || undefined;

  const streetNumber = clean(parts.streetNumber);
  const street = clean(parts.street);
  const firstLine =
    streetNumber && street ? `${streetNumber} ${street}` : (street ?? clean(parts.name));

  const lines = [firstLine, clean(parts.district), clean(parts.city), clean(parts.postalCode)];

  // Drop missing parts and exact repeats (geocoders sometimes give the same
  // place as both the district and the city).
  const unique = lines.filter(
    (line, index): line is string => line !== undefined && lines.indexOf(line) === index,
  );

  return unique.length > 0 ? unique.join(', ') : null;
}

/** "53.48095, -2.23743": five decimal places is roughly one metre. */
export function formatCoordinates(latitude: number, longitude: number): string {
  return `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
}

/**
 * Describes how accurate a reading is, in plain words.
 * Returns null if the accuracy is unknown.
 */
export function describeAccuracy(metres: number | null | undefined): string | null {
  if (metres === null || metres === undefined || !Number.isFinite(metres) || metres < 0) {
    return null;
  }
  if (metres < 100) {
    const rounded = Math.max(5, Math.round(metres / 5) * 5);
    return `Accurate to about ${rounded} m`;
  }
  if (metres < 1000) {
    return `Rough location: accurate to about ${Math.round(metres / 50) * 50} m`;
  }
  return `Rough location: accurate to about ${(metres / 1000).toFixed(1)} km`;
}
