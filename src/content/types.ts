/** A source that a guide's instructions are taken from. */
export type Source = {
  title: string;
  url: string;
};

/** Names of the diagrams a guide step can show. See src/components/diagrams. */
export type DiagramId =
  | 'armsStraight'
  | 'defibrillator'
  | 'handPosition'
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
