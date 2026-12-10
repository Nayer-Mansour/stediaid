import type { Guide } from '@/content/types';

/**
 * Choking in an adult.
 *
 * Follows the escalation in Resuscitation Council UK's 2025 first aid
 * guidelines (cough, then up to 5 back blows, then up to 5 abdominal thrusts,
 * then alternate), with the technique for each from St John Ambulance.
 *
 * The alerts cover the two decisions that change what to do: whether the
 * person can still cough (then don't intervene yet), and whether they have
 * become unresponsive (then it's CPR).
 */
export const CHOKING_GUIDE: Guide = {
  id: 'choking',
  title: 'Choking',
  homeHint: "Can't breathe, cough or speak",
  alerts: [
    {
      text: 'Can they still cough? Keep encouraging them to cough. Only start back blows if coughing stops working.',
    },
    {
      text: 'If they become unresponsive, start CPR.',
      linkTo: { guide: 'cpr', label: 'Go to CPR' },
    },
  ],
  steps: [
    {
      instruction: 'Encourage them to cough.',
      detail: "Remove anything you can see in their mouth, but don't sweep your fingers around inside it.",
    },
    {
      instruction: 'Help them lean forwards. Support their chest with one hand.',
    },
    {
      instruction: 'With the heel of your other hand, give up to 5 sharp blows between their shoulder blades.',
      detail: 'Check their mouth after each one.',
      diagram: 'chokingBackBlows',
    },
    {
      instruction: 'Still choking? Stand behind them and put your arms around their waist.',
    },
    {
      instruction: 'Make a fist. Place it between their belly button and the bottom of their chest.',
      diagram: 'chokingAbdominalThrusts',
    },
    {
      instruction: 'Grab your fist with your other hand. Pull sharply inwards and upwards, up to 5 times.',
      detail: 'Check their mouth after each one.',
    },
    {
      instruction: 'Still choking? Keep repeating 5 back blows, then 5 abdominal thrusts, until help arrives.',
    },
    {
      instruction: 'Once it clears, they still need to be checked by a paramedic or doctor.',
      detail: "Abdominal thrusts can cause injuries that aren't obvious straight away.",
    },
  ],
  sources: [
    {
      title: 'Resuscitation Council UK: First aid guidelines (2025)',
      url: 'https://www.resus.org.uk/library/2025-resuscitation-guidelines/first-aid-guidelines',
    },
    {
      title: 'St John Ambulance: Choking',
      url: 'https://www.sja.org.uk/first-aid-advice/choking/',
    },
  ],
  imageCredits: [
    {
      usedFor: 'All illustrations',
      origin: 'Generated with Google Gemini, then checked against St John Ambulance guidance.',
    },
  ],
};
