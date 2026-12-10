import { Colors } from '@/constants/theme';

/** Shared colours so every diagram looks like part of one set. */
export const D = {
  ink: Colors.text,
  muted: Colors.textSecondary,
  fill: Colors.surface,
  body: '#E4E7EC',
  highlight: Colors.emergency,
  white: Colors.background,
} as const;

/** All diagrams use the same canvas, so they line up in the guide. */
export const VIEWBOX = '0 0 240 160';
