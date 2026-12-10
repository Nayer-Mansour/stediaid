/**
 * Design tokens: the single place for colours, spacing and text sizes.
 *
 * Why one file: changing a colour or size here updates every screen, and it
 * keeps the look consistent. The app uses one high-contrast light theme on
 * purpose (see docs/decisions.md), because readability under stress matters
 * more than matching the phone's dark mode.
 */

export const Colors = {
  background: '#FFFFFF',
  surface: '#F2F4F7',
  text: '#101828',
  textSecondary: '#475467',
  emergency: '#C8102E',
  emergencyPressed: '#9E0C24',
  onEmergency: '#FFFFFF',
  testModeBackground: '#FFF4CC',
  testModeText: '#7A5B00',
  border: '#D0D5DD',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const FontSize = {
  small: 14,
  body: 18,
  heading: 24,
  title: 34,
  callButton: 40,
} as const;

/** Apple recommends touch targets of at least 44pt; ours are much larger. */
export const MinTouchTarget = 64;
