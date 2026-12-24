import { GripVertical } from 'lucide-react';
import { DraggableButton } from '@/components/lesson/draggable-button';
import type { AnswerState } from '@/components/lesson/answer-colors';
import { AnswerTile } from '@/components/lesson/answer-tile';
import { matchCardClass } from './match-card';

interface ResponseCardProps {
  text: string;
  state: AnswerState;
  onSelect: () => void;
  /** The complaint under the pointer while dragging, or null. */
  onDragOver: (complaint: number | null) => void;
  onDrop: (complaint: number | null) => void;
}

/** A response the learner can drag onto a complaint, tap, or pick by keyboard. */
export function ResponseCard({
  text,
  state,
  onSelect,
  onDragOver,
  onDrop,
}: ResponseCardProps) {
  const isSolved = state === 'correct' || state === 'shown';

  return (
    <DraggableButton
      isSelected={state === 'selected'}
      isDisabled={isSolved}
      onSelect={onSelect}
      onDragOver={(dropId) => onDragOver(toNumber(dropId))}
      onDrop={(dropId) => onDrop(toNumber(dropId))}
      className={matchCardClass(
        state,
        // On narrow screens the card sits in the lavender tray.
        state === 'idle' ? '@max-2xl:bg-card' : undefined
      )}
    >
      <AnswerTile
        state={state}
        className={
          state === 'idle'
            ? 'bg-secondary text-secondary-foreground'
            : undefined
        }
      >
        <GripVertical className="size-5" aria-hidden />
      </AnswerTile>
      {text}
    </DraggableButton>
  );
}

function toNumber(dropId: string | null) {
  return dropId === null ? null : Number(dropId);
}
