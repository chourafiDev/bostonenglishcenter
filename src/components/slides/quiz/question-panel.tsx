import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  History,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { VideoQuestion } from '@/data/restaurant-video';
import { QuestionOptions } from './question-options';

const instructions: Record<VideoQuestion['kind'], string> = {
  choice: 'Choose the best answer',
  gap: 'Drag or tap the missing word',
  'true-false': 'True or false?',
};

interface QuestionPanelProps {
  question: VideoQuestion;
  number: number;
  total: number;
  result: 'correct' | 'shown' | undefined;
  wrong: string | null;
  onAnswer: (option: string) => void;
  onShowAnswer: () => void;
  onRewatch: () => void;
  onContinue: () => void;
  onStep: (step: 1 | -1) => void;
}

/** Scrolls the question into view and lets keyboard users carry on from it. */
function focusOnOpen(panel: HTMLElement | null) {
  panel?.focus();
}

/** One question under the paused video. */
export function QuestionPanel({
  question,
  number,
  total,
  result,
  wrong,
  onAnswer,
  onShowAnswer,
  onRewatch,
  onContinue,
  onStep,
}: QuestionPanelProps) {
  return (
    <section
      ref={focusOnOpen}
      tabIndex={-1}
      aria-label={`Question ${number}`}
      className="flex flex-col gap-2.5 rounded-xl bg-muted p-3 outline-none motion-safe:animate-slide-enter sm:px-4"
    >
      {/* On a narrow card the buttons move below the answers. */}
      <div className="flex items-center gap-3 @max-3xl:contents">
        <div className="-ml-2 flex items-center">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Previous question"
            disabled={number === 1}
            onClick={() => onStep(-1)}
          >
            <ChevronLeft />
          </Button>
          <h3 className="font-semibold tabular-nums">
            Question {number} of {total}
          </h3>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Next question"
            disabled={number === total}
            onClick={() => onStep(1)}
          >
            <ChevronRight />
          </Button>
        </div>
        <p className="text-muted-foreground @max-3xl:hidden">
          {instructions[question.kind]}
        </p>
        <div className="ml-auto flex gap-2 @max-3xl:order-last @max-3xl:ml-0">
          <Button variant="outline" onClick={onRewatch} className="max-sm:px-3">
            <History aria-hidden />
            Rewatch
          </Button>
          {!result && (
            <Button
              variant="outline"
              size="icon"
              aria-label="Show answer"
              title="Show answer"
              onClick={onShowAnswer}
            >
              <Eye />
            </Button>
          )}
          <Button
            variant={result ? 'default' : 'outline'}
            onClick={onContinue}
            className="max-sm:px-3"
          >
            {result ? 'Continue' : 'Skip'}
            <ArrowRight aria-hidden />
          </Button>
        </div>
      </div>

      <QuestionOptions
        question={question}
        result={result}
        wrong={wrong}
        onAnswer={onAnswer}
      />

      <p role="status" className="min-h-6">
        {wrong && (
          <span className="font-semibold text-red">
            Not quite. Try again, or rewatch that part.
          </span>
        )}
        {result && (
          <>
            <span className="font-semibold">
              {result === 'correct' ? 'Correct! ' : 'Answer shown. '}
            </span>
            “{question.evidence}”
          </>
        )}
      </p>
    </section>
  );
}
