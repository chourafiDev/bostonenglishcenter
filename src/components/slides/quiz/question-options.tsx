import { Check, Eye, X } from 'lucide-react';
import { answerColors } from '@/components/lesson/answer-colors';
import { DraggableButton } from '@/components/lesson/draggable-button';
import type { VideoQuestion } from '@/data/restaurant-video';
import { cn } from '@/lib/utils';

interface QuestionOptionsProps {
  question: VideoQuestion;
  result: 'correct' | 'shown' | undefined;
  wrong: string | null;
  onAnswer: (option: string) => void;
}

const optionClass =
  'flex min-h-12 items-center gap-2.5 rounded-xl border-2 px-3.5 py-2 text-left leading-snug font-semibold transition-colors aria-disabled:cursor-default';

/** The prompt and its answers: buttons, or words to drag into the sentence. */
export function QuestionOptions(props: QuestionOptionsProps) {
  return props.question.kind === 'gap' ? (
    <GapQuestion {...props} />
  ) : (
    <ChoiceQuestion {...props} />
  );
}

function ChoiceQuestion({
  question,
  result,
  wrong,
  onAnswer,
}: QuestionOptionsProps) {
  return (
    <>
      <Prompt>{question.prompt}</Prompt>
      <div className="flex flex-wrap gap-2 max-sm:flex-col">
        {question.options.map((option, index) => {
          const isAnswer = option === question.answer;
          return (
            <button
              key={option}
              type="button"
              aria-disabled={!!result}
              onClick={() => onAnswer(option)}
              className={cn(
                optionClass,
                'sm:flex-1',
                result
                  ? isAnswer
                    ? answerColors[result]
                    : 'border-border bg-card opacity-60'
                  : option === wrong
                    ? answerColors.wrong
                    : answerColors.idle
              )}
            >
              {question.kind === 'choice' && (
                <span aria-hidden className="opacity-60">
                  {'abc'[index]})
                </span>
              )}
              {option}
              <ResultIcon
                state={
                  result && isAnswer
                    ? result
                    : option === wrong
                      ? 'wrong'
                      : undefined
                }
              />
            </button>
          );
        })}
      </div>
    </>
  );
}

function GapQuestion({
  question,
  result,
  wrong,
  onAnswer,
}: QuestionOptionsProps) {
  const [before, after] = question.prompt.split('___');
  const word = result ? question.answer : wrong;

  return (
    <>
      <Prompt>
        {before}
        <span
          data-drop-id="gap"
          className={cn(
            'mx-1 inline-flex min-h-10 min-w-28 items-center justify-center rounded-lg border-2 px-3 align-middle',
            result
              ? answerColors[result]
              : wrong
                ? answerColors.wrong
                : 'border-dashed border-muted-foreground'
          )}
        >
          {word ?? <span className="sr-only">missing word</span>}
        </span>
        {after}
      </Prompt>
      <div className="flex flex-wrap gap-2">
        {question.options.map((option) => (
          <DraggableButton
            key={option}
            isDisabled={!!result}
            onSelect={() => onAnswer(option)}
            onDrop={(dropId) => dropId && onAnswer(option)}
            className={cn(
              optionClass,
              option === wrong ? answerColors.wrong : answerColors.idle,
              result &&
                (option === question.answer
                  ? answerColors[result]
                  : 'opacity-60 hover:border-border')
            )}
          >
            {option}
            <ResultIcon
              state={
                result && option === question.answer
                  ? result
                  : option === wrong
                    ? 'wrong'
                    : undefined
              }
            />
          </DraggableButton>
        ))}
      </div>
    </>
  );
}

function Prompt({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex min-h-10 flex-wrap items-center text-lg font-semibold sm:text-xl">
      <span>{children}</span>
    </p>
  );
}

/** An icon beside the colour, so results never rely on colour alone. */
function ResultIcon({ state }: { state?: 'correct' | 'shown' | 'wrong' }) {
  if (!state) return null;
  const Icon = { correct: Check, shown: Eye, wrong: X }[state];
  return (
    <Icon className="ml-auto size-5 shrink-0" strokeWidth={3} aria-hidden />
  );
}
