import type { Guide } from '@/content/types';

/**
 * Severe bleeding in an adult.
 *
 * The core is Resuscitation Council UK's 2025 first aid guidance: firm,
 * direct pressure, using any clean material if there's no dressing. The
 * technique details (gloves, objects in the wound, securing the dressing)
 * come from St John Ambulance's severe bleeding page.
 *
 * Tourniquets are only mentioned as something the call handler may guide the
 * user through. RCUK's key points say to use only equipment you've been
 * trained to use, so the app doesn't teach tourniquet technique step by step.
 */
export const BLEEDING_GUIDE: Guide = {
  id: 'bleeding',
  title: 'Severe bleeding',
  homeHint: 'Heavy bleeding that won’t stop',
  alerts: [
    {
      text: 'Blood pumping out, or soaking through whatever you press with? Tell the call handler straight away: this can be life-threatening.',
    },
    {
      text: 'If they become unresponsive and stop breathing normally, start CPR.',
      linkTo: { guide: 'cpr', label: 'Go to CPR' },
    },
  ],
  steps: [
    {
      instruction: 'Put on gloves if you have them.',
      detail: "Don't waste time looking for them.",
    },
    {
      instruction: 'Press firmly on the wound with a clean cloth or dressing.',
      detail: 'No dressing? Use any clean material, such as a towel or clothing. Use your hand if there is nothing else.',
      diagram: 'bleedingPressure',
    },
    {
      instruction: 'Keep pressing firmly. Pressure is what slows the bleeding.',
    },
    {
      instruction: "Something stuck in the wound? Don't pull it out. Press on either side of it instead.",
      detail: 'It may be helping to plug the wound.',
      diagram: 'bleedingObject',
    },
    {
      instruction: 'Once the bleeding is under control, tie a bandage firmly over the dressing.',
      detail: 'Tie the knot over the wound. If blood shows through, put a second dressing on top.',
    },
    {
      instruction: "Bleeding from an arm or leg that pressure won't slow? Tell the call handler.",
      detail:
        'They may guide you to use a tourniquet. It goes 5 to 7 cm above the wound, never over a joint. Note the time it went on, and never loosen it.',
    },
    {
      instruction: 'Stay with them and keep checking on them until help arrives.',
    },
  ],
  sources: [
    {
      title: 'Resuscitation Council UK: First aid guidelines (2025)',
      url: 'https://www.resus.org.uk/library/2025-resuscitation-guidelines/first-aid-guidelines',
    },
    {
      title: 'St John Ambulance: Severe bleeding',
      url: 'https://www.sja.org.uk/first-aid-advice/severe-bleeding/',
    },
    {
      title: 'St John Ambulance: Life-threatening bleed',
      url: 'https://www.sja.org.uk/first-aid-advice/life-threatening-bleed/',
    },
  ],
  imageCredits: [
    {
      usedFor: 'All illustrations',
      origin: 'Generated with Google Gemini, then checked against St John Ambulance guidance.',
    },
  ],
};
