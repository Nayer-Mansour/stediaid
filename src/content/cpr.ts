import type { GuideStep, ImageCredit, Source } from '@/content/types';

/**
 * Hands-only CPR for adults.
 *
 * Content rules (see docs/decisions.md):
 * - Every instruction comes from the sources below. Nothing is invented.
 * - Hands-only CPR is shown because call handlers give compression-only
 *   instructions unless the caller says they are trained in rescue breaths.
 * - Diagrams carry the instruction; captions stay short so they can be read
 *   at a glance, and so screen readers have something to read out.
 *
 * Content is kept separate from the screen so it can be reviewed, and later
 * updated, without touching any UI code.
 */

/** Resuscitation Council UK: 100 to 120 compressions a minute. We use the middle. */
export const COMPRESSIONS_PER_MINUTE = 110;

/** Shown above the beat, because it applies to every step. */
export const CPR_CALL_REMINDER =
  'Put your phone on speaker. Follow the call handler first: their instructions come before this guide.';

export const CPR_STEPS: GuideStep[] = [
  {
    instruction: 'Heel of one hand on the lower half of the breastbone.',
    diagram: 'handPosition',
  },
  {
    instruction: 'Other hand on top. Lock your fingers together.',
    diagram: 'lockedHands',
  },
  {
    instruction: 'Kneel next to them. Shoulders over their chest, arms straight.',
    detail: "On a bed? Don't move them to the floor. Push harder instead.",
    diagram: 'armsStraight',
  },
  {
    instruction: 'Push down 5 to 6 cm, then let the chest come all the way back up.',
    diagram: 'pushDepth',
  },
  {
    instruction: 'Push to the beat. Keep pauses as short as possible.',
    detail: 'If someone else can help, swap every 1 to 2 minutes.',
  },
  {
    instruction: 'Defibrillator (AED) arrives? Switch it on and follow its instructions.',
    detail: 'Anyone can use one. No training is needed.',
    diagram: 'defibrillator',
  },
  {
    instruction:
      'Keep going until help takes over, they start breathing normally, or the defibrillator tells you to stop.',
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

export const CPR_IMAGE_CREDITS: ImageCredit[] = [
  {
    usedFor: 'Hand position, body position, push and release, and defibrillator illustrations',
    origin: 'Generated with Google Gemini, then checked against Resuscitation Council UK guidance.',
  },
  {
    usedFor: 'Locked hands illustration',
    origin: '"2002 CPR Technique", OpenStax College, Anatomy & Physiology',
    url: 'https://commons.wikimedia.org/wiki/File:2002_CPR_Technique.jpg',
    licence: 'CC BY 3.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/3.0/',
    changes: 'Cropped to show the hands only.',
  },
];
