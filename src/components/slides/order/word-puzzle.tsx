import { Check, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { answerColors } from '@/components/lesson/answer-colors';
import { DraggableButton } from '@/components/lesson/draggable-button';
import { cn } from '@/lib/utils';
import type { Puzzle } from './use-order-game';

interface WordPuzzleProps {
  words: string[];
  puzzle: Puzzle;
  onPlace: (word: number, slot?: number) => void;
  onRemove: (word: number) => void;
}

const wordClass =
  'flex min-h-12 items-center justify-center gap-1.5 rounded-xl border-2 px-3.5 py-1.5 text-lg font-semibold transition-colors sm:min-h-14 sm:px-5 sm:text-2xl';

/** The line to build, and under it the jumbled words. */
export function WordPuzzle({
  words,
  puzzle,
  onPlace,
  onRemove,
}: WordPuzzleProps) {
  const { bank, slots, isWrong, result } = puzzle;
  const [target, setTarget] = useState<string | null>(null);
  const bankRef = useRef<HTMLUListElement>(null);

  function drop(word: number, dropId: string | null) {
    setTarget(null);
    if (dropId === 'bank') onRemove(word);
    else if (dropId !== null) onPlace(word, Number(dropId));
  }

  function takeBack(word: number) {
    onRemove(word);
    // The word leaves the line, so keyboard focus follows it to the bank.
    bankRef.current?.children[bank.indexOf(word)]
      ?.querySelector('button')
      ?.focus();
  }

  function getColor(word: number, slot: number) {
    if (result) return answerColors[result];
    if (!isWrong) return answerColors.idle;
    return word === slot ? answerColors.correct : answerColors.wrong;
  }

  return (
    <>
      <ol
        aria-label="Your sentence"
        className="flex flex-wrap justify-center gap-2"
      >
        {slots.map((word, slot) => (
          <li key={slot} data-drop-id={slot}>
            {word === null ? (
              <div
                className={cn(
                  wordClass,
                  'min-w-18 border-dashed border-muted-foreground/60 sm:min-w-24',
                  target === String(slot) && 'border-link bg-secondary'
                )}
              >
                <span className="sr-only">Empty place {slot + 1}</span>
              </div>
            ) : (
              <DraggableButton
                key={word}
                isDisabled={!!result}
                onSelect={() => takeBack(word)}
                onDragOver={setTarget}
                onDrop={(dropId) => drop(word, dropId)}
                className={cn(
                  wordClass,
                  getColor(word, slot),
                  !isWrong && target === String(slot) && 'border-link'
                )}
              >
                {isWrong && <PlaceIcon isRight={word === slot} />}
                {words[word]}
              </DraggableButton>
            )}
          </li>
        ))}
      </ol>

      {!result && (
        <ul
          ref={bankRef}
          role="list"
          aria-label="Words"
          data-drop-id="bank"
          className="flex flex-wrap justify-center gap-2"
        >
          {bank.map((word) => {
            const isUsed = slots.includes(word);
            return (
              <li key={word}>
                {/* A used word leaves its place behind, so nothing jumps. */}
                <DraggableButton
                  isDisabled={isUsed}
                  onSelect={() => onPlace(word)}
                  onDragOver={setTarget}
                  onDrop={(dropId) => dropId !== 'bank' && drop(word, dropId)}
                  className={cn(
                    wordClass,
                    isUsed
                      ? 'border-transparent bg-foreground/5 text-transparent'
                      : answerColors.idle
                  )}
                >
                  {words[word]}
                </DraggableButton>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

/** An icon beside the colour, so results never rely on colour alone. */
function PlaceIcon({ isRight }: { isRight: boolean }) {
  const Icon = isRight ? Check : X;
  return (
    <>
      <Icon className="size-5" strokeWidth={3} aria-hidden />
      <span className="sr-only">
        {isRight ? 'Right place:' : 'Wrong place:'}
      </span>
    </>
  );
}
