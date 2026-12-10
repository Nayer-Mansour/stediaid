/** A source that a guide's instructions are taken from. */
export type Source = {
  title: string;
  url: string;
};

/** Where an image came from. Licensed images must give url and licence. */
export type ImageCredit = {
  /** What the image shows in the app, e.g. "Locked hands illustration". */
  usedFor: string;
  /** Where it came from, e.g. the original title and author. */
  origin: string;
  /** Link to the original file, if there is one. */
  url?: string;
  licence?: string;
  licenceUrl?: string;
  /** How we changed it (CC licences ask us to say), if at all. */
  changes?: string;
};

/** Names of the diagrams a guide step can show. See src/components/diagrams. */
export type DiagramId =
  | 'armsStraight'
  | 'defibrillator'
  | 'handPosition'
  | 'lockedHands'
  | 'pushDepth'
  | 'recoveryArmOut'
  | 'recoveryHandKnee'
  | 'recoveryRoll'
  | 'recoveryFinal'
  | 'bleedingPressure'
  | 'bleedingObject'
  | 'chokingBackBlows'
  | 'chokingAbdominalThrusts';

/** One numbered instruction in a guide. */
export type GuideStep = {
  /** Short caption, read at a glance. Also read out by screen readers. */
  instruction: string;
  /** Optional extra detail in smaller text. */
  detail?: string;
  /** Optional diagram shown above the caption. */
  diagram?: DiagramId;
};

/** Every guide in the app. Used in links between guides and in the URL. */
export type GuideId = 'cpr' | 'choking' | 'bleeding' | 'recovery-position';

/** An important warning shown at the top of a guide, optionally linking to another guide. */
export type GuideAlert = {
  text: string;
  linkTo?: { guide: GuideId; label: string };
};

/** Everything needed to show one guide. Screens render this; they hold no content. */
export type Guide = {
  id: GuideId;
  title: string;
  /** One line on the home screen saying when to use this guide. */
  homeHint: string;
  /** Warnings shown above the steps, e.g. "not breathing normally? Use CPR". */
  alerts: GuideAlert[];
  /** If set, the guide shows the compression metronome at this rate. */
  compressionsPerMinute?: number;
  steps: GuideStep[];
  sources: Source[];
  imageCredits: ImageCredit[];
};
