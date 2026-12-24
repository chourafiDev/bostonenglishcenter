import { Check, Eye, X, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { AnswerState } from './answer-colors';

const tileColors: Record<AnswerState, string> = {
  idle: 'bg-card text-muted-foreground',
  selected: 'bg-secondary text-secondary-foreground',
  target: 'bg-card text-secondary-foreground',
  wrong: 'bg-card text-red',
  correct: 'bg-card text-green',
  shown: 'bg-card text-blue',
};

const results: Partial<
  Record<AnswerState, { icon: LucideIcon; label: string }>
> = {
  correct: { icon: Check, label: 'Correct:' },
  shown: { icon: Eye, label: 'Answer shown:' },
  wrong: { icon: X, label: 'Try again:' },
};

interface AnswerTileProps {
  state: AnswerState;
  className?: string;
  /** Shown until the card has a result. */
  children: ReactNode;
}

/** Small square that turns into the result icon, so colour is never alone. */
export function AnswerTile({ state, className, children }: AnswerTileProps) {
  const result = results[state];

  return (
    <span
      className={cn(
        'grid size-9 shrink-0 place-items-center rounded-lg font-semibold tabular-nums transition-colors',
        tileColors[state],
        className
      )}
    >
      {result ? (
        <>
          <result.icon className="size-5" strokeWidth={2.5} aria-hidden />
          <span className="sr-only">{result.label}</span>
        </>
      ) : (
        children
      )}
    </span>
  );
}
