import {
  answerColors,
  type AnswerState,
} from '@/components/lesson/answer-colors';
import { cn } from '@/lib/utils';

/** Shared look of complaint and response cards. */
export function matchCardClass(state: AnswerState, className?: string) {
  return cn(
    'flex size-full min-h-15 items-center gap-3 rounded-xl px-3 py-2 text-left leading-snug font-medium transition-colors aria-disabled:cursor-default',
    answerColors[state],
    // These cards lie on white, so they are grey until something happens.
    state === 'idle' &&
      'bg-background dark:bg-muted dark:hover:bg-secondary/60',
    className
  );
}
