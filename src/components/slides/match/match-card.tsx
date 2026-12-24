import { Check, Eye, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { answerColors } from '@/components/lesson/answer-colors';
import { cn } from '@/lib/utils';

export type MatchCardState =
  'idle' | 'selected' | 'target' | 'wrong' | 'correct' | 'shown';

const states: Record<MatchCardState, string> = {
  ...answerColors,
  selected: 'border-link bg-secondary text-secondary-foreground',
  target: 'border-link bg-secondary text-secondary-foreground',
};

/** Shared look of complaint and response cards. */
export function matchCardClass(state: MatchCardState, className?: string) {
  return cn(
    'flex size-full min-h-15 items-center gap-3 rounded-xl border-2 px-3 py-2 text-left leading-snug font-medium transition-colors aria-disabled:cursor-default',
    states[state],
    className
  );
}

const results: Partial<Record<MatchCardState, ReactNode>> = {
  correct: (
    <>
      <Check className="size-5" strokeWidth={3} aria-hidden />
      <span className="sr-only">Correct</span>
    </>
  ),
  shown: (
    <>
      <Eye className="size-5" aria-hidden />
      <span className="sr-only">Answer shown</span>
    </>
  ),
  wrong: (
    <>
      <X className="size-5" strokeWidth={3} aria-hidden />
      <span className="@max-2xl:sr-only">Try again</span>
    </>
  ),
};

/** Icon (and words, for a mistake) so results never rely on colour alone. */
export function MatchResult({ state }: { state: MatchCardState }) {
  const result = results[state];
  return (
    result && (
      <span className="ml-auto flex shrink-0 items-center gap-1 font-semibold">
        {result}
      </span>
    )
  );
}
