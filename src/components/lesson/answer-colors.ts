export type AnswerState =
  'idle' | 'selected' | 'target' | 'wrong' | 'correct' | 'shown';

/** Colours of an answer card, shared by every exercise. */
export const answerColors: Record<AnswerState, string> = {
  idle: 'bg-card hover:bg-secondary/60',
  selected: 'bg-primary text-primary-foreground',
  target: 'bg-secondary text-secondary-foreground',
  wrong: 'bg-red-tint text-red motion-safe:animate-shake',
  correct: 'bg-green-tint text-green',
  shown: 'bg-blue-tint text-blue',
};

/** An empty place that waits for a dragged word. */
export const emptyPlaceClass =
  'border-2 border-dashed border-link/40 bg-secondary/40';
