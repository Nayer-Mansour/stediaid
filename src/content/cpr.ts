import type { GuideStep, Source } from '@/content/types';

/**
 * Hands-only CPR for adults.
 *
 * Content rules (see docs/decisions.md):
 * - Every instruction comes from the sources below. Nothing is invented.
 * - Hands-only CPR is shown because call handlers give compression-only
 *   instructions unless the caller says they are trained in rescue breaths.
 * - Wording is short and plain, because it is read under stress.
 *
 * Content is kept separate from the screen so it can be reviewed, and later
 * updated, without touching any UI code.
 */

/** Resuscitation Council UK: 100 to 120 compressions a minute. We use the middle. */
export const COMPRESSIONS_PER_MINUTE = 110;

export const CPR_STEPS: GuideStep[] = [
  {
    instruction: 'Put your phone on speaker and keep it next to you.',
    detail: 'Follow what the call handler tells you. Their instructions come first.',
  },
  {
    instruction: 'Kneel next to the person.',
    detail: "If they're on a bed, don't move them to the floor. Push harder instead.",
  },
  {
    instruction: 'Put the heel of one hand on the lower half of the breastbone, in the centre of the chest.',
  },
  {
    instruction: 'Put your other hand on top and lock your fingers together.',
  },
  {
    instruction: 'Keep your arms straight, with your shoulders over their chest.',
  },
  {
    instruction: 'Push straight down 5 to 6 cm, then let the chest come all the way back up.',
  },
  {
    instruction: 'Push to the beat below. Keep going with as few pauses as possible.',
    detail: 'If someone else can help, swap every 1 to 2 minutes, keeping pauses short.',
  },
  {
    instruction: 'If someone brings a defibrillator (AED), switch it on and follow its instructions.',
    detail: 'Anyone can use one. No training is needed.',
  },
  {
    instruction: 'Keep going until help takes over, the person starts breathing normally, or the defibrillator tells you to stop.',
  },
];

export const CPR_SOURCES: Source[] = [
  {
    title: 'Resuscitation Council UK: Adult basic life support guidelines (2025)',
    url: 'https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-basic-life-support-guidelines',
  },
  {
    title: 'St John Ambulance: How to do CPR',
    url: 'https://www.sja.org.uk/first-aid-advice/cpr/',
  },
];
