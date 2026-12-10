/** A source that a guide's instructions are taken from. */
export type Source = {
  title: string;
  url: string;
};

/** Credit for an openly licensed image, as its licence requires. */
export type ImageCredit = {
  /** What the image shows in the app, e.g. "Locked hands illustration". */
  usedFor: string;
  /** Original title and author. */
  original: string;
  /** Link to the original file. */
  url: string;
  licence: string;
  licenceUrl: string;
  /** How we changed it (the licence asks us to say), if at all. */
  changes?: string;
};

/** Names of the diagrams a guide step can show. See src/components/diagrams. */
export type DiagramId =
  | 'armsStraight'
  | 'defibrillator'
  | 'handPosition'
  | 'lockedHands'
  | 'pushDepth';

/** One numbered instruction in a guide. */
export type GuideStep = {
  /** Short caption, read at a glance. Also read out by screen readers. */
  instruction: string;
  /** Optional extra detail in smaller text. */
  detail?: string;
  /** Optional diagram shown above the caption. */
  diagram?: DiagramId;
};
