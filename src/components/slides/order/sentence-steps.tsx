import { Check, Eye } from 'lucide-react';
import { answerColors } from '@/components/lesson/answer-colors';
import { cn } from '@/lib/utils';
import type { Puzzle } from './use-order-game';

interface SentenceStepsProps {
  puzzles: Puzzle[];
  current: number;
  onOpen: (index: number) => void;
}

/** Numbered steps, one for each sentence. All of them are always open. */
export function SentenceSteps({
  puzzles,
  current,
  onOpen,
}: SentenceStepsProps) {
  return (
    <ol className="flex gap-1.5 sm:gap-2" aria-label="Sentences">
      {puzzles.map(({ result }, index) => (
        <li key={index} className="max-sm:flex-1">
          <button
            type="button"
            aria-label={`Sentence ${index + 1}${result ? (result === 'correct' ? ', correct' : ', answer shown') : ''}`}
            aria-current={index === current ? 'step' : undefined}
            onClick={() => onOpen(index)}
            className={cn(
              'grid h-10 w-full place-items-center rounded-xl font-semibold transition-colors sm:w-10',
              answerColors[index === current ? 'selected' : (result ?? 'idle')]
            )}
          >
            {result === 'correct' ? (
              <Check className="size-5" strokeWidth={3} aria-hidden />
            ) : result === 'shown' ? (
              <Eye className="size-5" aria-hidden />
            ) : (
              index + 1
            )}
          </button>
        </li>
      ))}
    </ol>
  );
}
