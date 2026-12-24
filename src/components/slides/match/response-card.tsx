import { GripVertical } from 'lucide-react';
import { DraggableButton } from '@/components/lesson/draggable-button';
import { MatchResult, matchCardClass, type MatchCardState } from './match-card';

interface ResponseCardProps {
  text: string;
  state: MatchCardState;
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
      className={matchCardClass(state)}
    >
      {!isSolved && (
        <GripVertical className="size-5 shrink-0 opacity-50" aria-hidden />
      )}
      {text}
      {isSolved && <MatchResult state={state} />}
    </DraggableButton>
  );
}

function toNumber(dropId: string | null) {
  return dropId === null ? null : Number(dropId);
}
