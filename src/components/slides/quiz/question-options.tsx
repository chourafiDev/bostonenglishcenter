import { Check, Eye, GripVertical, X } from 'lucide-react';
import {
  answerColors,
  emptyPlaceClass,
  type AnswerState,
} from '@/components/lesson/answer-colors';
import { AnswerTile } from '@/components/lesson/answer-tile';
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
  'flex min-h-12 items-center gap-3 rounded-xl px-3 py-2 text-left leading-snug font-semibold transition-colors aria-disabled:cursor-default';

/** The prompt and its answers: buttons, or words to drag into the sentence. */
export function QuestionOptions(props: QuestionOptionsProps) {
  return props.question.kind === 'gap' ? (
    <GapQuestion {...props} />
  ) : (
    <ChoiceQuestion {...props} />
  );
}

function getState(
  option: string,
  { question, result, wrong }: QuestionOptionsProps
): AnswerState {
  if (result && option === question.answer) return result;
  return option === wrong ? 'wrong' : 'idle';
}

function idleTile(state: AnswerState) {
  return state === 'idle'
    ? 'bg-secondary text-secondary-foreground'
    : undefined;
}

function ChoiceQuestion(props: QuestionOptionsProps) {
  const { question, result, onAnswer } = props;

  return (
    <>
      <Prompt>{question.prompt}</Prompt>
      <div className="flex flex-wrap gap-2 max-sm:flex-col">
        {question.options.map((option, index) => {
          const isAnswer = option === question.answer;
          const state = getState(option, props);
          return (
            <button
              key={option}
              type="button"
              aria-disabled={!!result}
              onClick={() => onAnswer(option)}
              className={cn(
                optionClass,
                'sm:flex-1',
                result && !isAnswer ? 'bg-card opacity-60' : answerColors[state]
              )}
            >
              {question.kind === 'choice' && (
                <AnswerTile state={state} className={idleTile(state)}>
                  <span aria-hidden>{'abc'[index]}</span>
                </AnswerTile>
              )}
              {option}
              {question.kind !== 'choice' && <ResultIcon state={state} />}
            </button>
          );
        })}
      </div>
    </>
  );
}

function GapQuestion(props: QuestionOptionsProps) {
  const { question, result, wrong, onAnswer } = props;
  const [before, after] = question.prompt.split('___');
  const word = result ? question.answer : wrong;

  return (
    <>
      <Prompt>
        {before}
        <span
          data-drop-id="gap"
          className={cn(
            'mx-1 inline-flex min-h-10 min-w-28 items-center justify-center rounded-lg px-3 align-middle',
            result
              ? answerColors[result]
              : wrong
                ? answerColors.wrong
                : emptyPlaceClass
          )}
        >
          {word ?? <span className="sr-only">missing word</span>}
        </span>
        {after}
      </Prompt>
      <div className="flex flex-wrap gap-2">
        {question.options.map((option) => {
          const state = getState(option, props);
          return (
            <DraggableButton
              key={option}
              isDisabled={!!result}
              onSelect={() => onAnswer(option)}
              onDrop={(dropId) => dropId && onAnswer(option)}
              className={cn(
                optionClass,
                result && option !== question.answer
                  ? 'bg-card opacity-60'
                  : answerColors[state]
              )}
            >
              <AnswerTile state={state} className={idleTile(state)}>
                <GripVertical className="size-5" aria-hidden />
              </AnswerTile>
              {option}
            </DraggableButton>
          );
        })}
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
function ResultIcon({ state }: { state: AnswerState }) {
  if (state !== 'correct' && state !== 'shown' && state !== 'wrong')
    return null;
  const Icon = { correct: Check, shown: Eye, wrong: X }[state];
  return (
    <Icon className="ml-auto size-5 shrink-0" strokeWidth={3} aria-hidden />
  );
}
