/** A source that a guide's instructions are taken from. */
export type Source = {
  title: string;
  url: string;
};

/** One numbered instruction in a guide. */
export type GuideStep = {
  /** Short, imperative instruction, read at a glance. */
  instruction: string;
  /** Optional extra detail in smaller text. */
  detail?: string;
};
