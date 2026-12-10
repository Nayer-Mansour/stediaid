import { normalisePhoneNumber, resolveDialNumber } from '../emergency';

describe('resolveDialNumber', () => {
  describe('in a release build', () => {
    it('dials 999', () => {
      expect(resolveDialNumber(false, undefined)).toBe('999');
    });

    it('ignores any test number', () => {
      expect(resolveDialNumber(false, '07700900123')).toBe('999');
    });
  });

  describe('in test mode', () => {
    it('dials nothing when no test number is set', () => {
      expect(resolveDialNumber(true, undefined)).toBeNull();
      expect(resolveDialNumber(true, '')).toBeNull();
      expect(resolveDialNumber(true, '   ')).toBeNull();
    });

    it('dials the configured test number, cleaned up', () => {
      expect(resolveDialNumber(true, '07700 900123')).toBe('07700900123');
      expect(resolveDialNumber(true, '+44 7700-900-123')).toBe('+447700900123');
    });

    it.each(['999', '112', '911'])('never dials the emergency number %s', (emergency) => {
      expect(resolveDialNumber(true, emergency)).toBeNull();
    });

    it.each(['9 9 9', ' 999 ', '999#', '+999', '+112', '(999)'])(
      'never dials a disguised emergency number: "%s"',
      (disguised) => {
        expect(resolveDialNumber(true, disguised)).toBeNull();
      },
    );

    it('dials nothing when the value has no digits', () => {
      expect(resolveDialNumber(true, '+')).toBeNull();
      expect(resolveDialNumber(true, 'my number')).toBeNull();
    });
  });
});

describe('normalisePhoneNumber', () => {
  it('keeps a leading plus and the digits only', () => {
    expect(normalisePhoneNumber(' +44 (0)7700 900-123 ')).toBe('+4407700900123');
  });

  it('drops a plus that is not at the start', () => {
    expect(normalisePhoneNumber('07700+900123')).toBe('07700900123');
  });
});
