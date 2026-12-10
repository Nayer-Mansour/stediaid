import type { Guide } from '@/content/types';

/**
 * The recovery position, for an adult who is unresponsive but breathing
 * normally.
 *
 * Content rules are the same as for CPR (see docs/decisions.md): every
 * instruction comes from the sources below, and captions stay short.
 * The alerts come first because using this guide on the wrong person is the
 * main risk: someone who is not breathing normally needs CPR instead, and
 * Resuscitation Council UK advises against moving an injured person into
 * this position.
 */
export const RECOVERY_POSITION_GUIDE: Guide = {
  id: 'recovery-position',
  title: 'Recovery position',
  homeHint: 'Unresponsive but breathing normally',
  alerts: [
    {
      text: 'Only if they are breathing normally. Not breathing, or only gasping? Start CPR instead.',
      linkTo: { guide: 'cpr', label: 'Go to CPR' },
    },
    {
      text: "Might they be injured, for example from a fall or a crash? Don't move them unless the call handler tells you to.",
    },
  ],
  steps: [
    {
      instruction: 'Kneel beside them and straighten their legs.',
      detail: 'Take off their glasses and remove bulky things from their pockets.',
    },
    {
      instruction: 'Put the arm nearest you out at a right angle, elbow bent, palm up.',
      diagram: 'recoveryArmOut',
    },
    {
      instruction: 'Bring their other arm across their chest. Hold the back of that hand against the cheek nearest you.',
    },
    {
      instruction: 'With your other hand, pull their far knee up so the foot is flat on the floor.',
      diagram: 'recoveryHandKnee',
    },
    {
      instruction: 'Keep their hand on their cheek. Pull the far knee towards you to roll them onto their side.',
      detail: 'Bend their top leg so the hip and knee are at right angles.',
      diagram: 'recoveryRoll',
    },
    {
      instruction: 'Tilt their head back and lift their chin to keep the airway open.',
      detail: 'Adjust the hand under their cheek if needed.',
      diagram: 'recoveryFinal',
    },
    {
      instruction: 'Keep checking their breathing until help arrives.',
      detail: 'If they stop breathing normally, roll them onto their back and start CPR.',
    },
    {
      instruction: 'If they are still in this position after 30 minutes, roll them onto their other side.',
    },
  ],
  sources: [
    {
      title: 'St John Ambulance: The recovery position',
      url: 'https://www.sja.org.uk/first-aid-advice/recovery-position/',
    },
    {
      title: 'Resuscitation Council UK: First aid guidelines (2025)',
      url: 'https://www.resus.org.uk/library/2025-resuscitation-guidelines/first-aid-guidelines',
    },
  ],
  imageCredits: [
    {
      usedFor: 'All illustrations',
      origin: 'Generated with Google Gemini, then checked against St John Ambulance guidance.',
    },
  ],
};
