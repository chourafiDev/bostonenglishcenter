import { Check, Eye, X, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type MatchCardState =
  'idle' | 'selected' | 'target' | 'wrong' | 'correct' | 'shown';

const cardColors: Record<MatchCardState, string> = {
  idle: 'bg-background hover:bg-secondary/60 dark:bg-muted dark:hover:bg-secondary/60',
  selected: 'bg-primary text-primary-foreground',
  target: 'bg-secondary text-secondary-foreground',
  wrong: 'bg-red-tint text-red motion-safe:animate-shake',
  correct: 'bg-green-tint text-green',
  shown: 'bg-blue-tint text-blue',
};

/** Shared look of complaint and response cards. */
export function matchCardClass(state: MatchCardState, className?: string) {
  return cn(
    'flex size-full min-h-15 items-center gap-3 rounded-xl px-3 py-2 text-left leading-snug font-medium transition-colors aria-disabled:cursor-default',
    cardColors[state],
    className
  );
}

const tileColors: Record<MatchCardState, string> = {
  idle: 'bg-card text-muted-foreground',
  selected: 'bg-secondary text-secondary-foreground',
  target: 'bg-card text-secondary-foreground',
  wrong: 'bg-card text-red',
  correct: 'bg-card text-green',
  shown: 'bg-card text-blue',
};

const results: Partial<
  Record<MatchCardState, { icon: LucideIcon; label: string }>
> = {
  correct: { icon: Check, label: 'Correct:' },
  shown: { icon: Eye, label: 'Answer shown:' },
  wrong: { icon: X, label: 'Try again:' },
};

interface MatchTileProps {
  state: MatchCardState;
  className?: string;
  /** Shown until the card has a result. */
  children: ReactNode;
}

/** Small square that turns into the result icon, so colour is never alone. */
export function MatchTile({ state, className, children }: MatchTileProps) {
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
