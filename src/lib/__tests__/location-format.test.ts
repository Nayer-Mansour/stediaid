import { describeAccuracy, formatAddress, formatCoordinates } from '../location-format';

describe('formatAddress', () => {
  it('joins number, street, city and postcode', () => {
    expect(
      formatAddress({
        streetNumber: '10',
        street: 'Oxford Road',
        city: 'Manchester',
        postalCode: 'M13 9PL',
      }),
    ).toBe('10 Oxford Road, Manchester, M13 9PL');
  });

  it('uses the street alone when there is no number', () => {
    expect(formatAddress({ street: 'Oxford Road', city: 'Manchester' })).toBe(
      'Oxford Road, Manchester',
    );
  });

  it('falls back to the place name when there is no street', () => {
    expect(formatAddress({ name: 'Piccadilly Gardens', city: 'Manchester' })).toBe(
      'Piccadilly Gardens, Manchester',
    );
  });

  it('skips empty and repeated parts', () => {
    expect(
      formatAddress({ street: ' ', district: 'Manchester', city: 'Manchester', postalCode: null }),
    ).toBe('Manchester');
  });

  it('returns null when there is nothing to show', () => {
    expect(formatAddress({})).toBeNull();
  });
});

describe('formatCoordinates', () => {
  it('shows five decimal places', () => {
    expect(formatCoordinates(53.480949, -2.237431)).toBe('53.48095, -2.23743');
  });
});

describe('describeAccuracy', () => {
  it('describes precise readings in metres, rounded to 5', () => {
    expect(describeAccuracy(12)).toBe('Accurate to about 10 m');
    expect(describeAccuracy(1)).toBe('Accurate to about 5 m');
  });

  it('flags rough readings', () => {
    expect(describeAccuracy(240)).toBe('Rough location: accurate to about 250 m');
    expect(describeAccuracy(1500)).toBe('Rough location: accurate to about 1.5 km');
  });

  it('returns null when accuracy is unknown or invalid', () => {
    expect(describeAccuracy(null)).toBeNull();
    expect(describeAccuracy(undefined)).toBeNull();
    expect(describeAccuracy(-1)).toBeNull();
  });
});
