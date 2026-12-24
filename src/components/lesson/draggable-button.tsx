'use client';

import { motion } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface DraggableButtonProps {
  isSelected?: boolean;
  /** Stays focusable, so keyboard users keep their place after an answer. */
  isDisabled?: boolean;
  onSelect: () => void;
  /** The `data-drop-id` under the pointer while dragging, or null. */
  onDragOver?: (dropId: string | null) => void;
  onDrop: (dropId: string | null) => void;
  className?: string;
  children: ReactNode;
}

/** A card that can be dragged onto a `data-drop-id` element, tapped or focused. */
export function DraggableButton({
  isSelected,
  isDisabled = false,
  onSelect,
  onDragOver,
  onDrop,
  className,
  children,
}: DraggableButtonProps) {
  // Letting go after a drag also fires a click, which must not select the card.
  const wasDragged = useRef(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      aria-pressed={isSelected}
      aria-disabled={isDisabled}
      drag={!isDisabled}
      dragSnapToOrigin
      dragMomentum={false}
      whileDrag={{
        scale: 1.03,
        rotate: 1.5,
        zIndex: 20,
        boxShadow: '0 18px 36px -12px rgb(27 16 34 / 0.35)',
      }}
      onPointerDown={() => (wasDragged.current = false)}
      onDragStart={() => (wasDragged.current = true)}
      onDrag={(_, { point }) =>
        onDragOver?.(findDropId(point, buttonRef.current))
      }
      onDragEnd={(_, { point }) => onDrop(findDropId(point, buttonRef.current))}
      onClick={() => {
        if (!wasDragged.current && !isDisabled) onSelect();
        wasDragged.current = false;
      }}
      className={cn(
        className,
        'relative',
        !isDisabled && 'cursor-grab touch-none active:cursor-grabbing'
      )}
    >
      {children}
    </motion.button>
  );
}

/** Looks under the dragged card, which may itself sit inside a drop target. */
function findDropId(
  { x, y }: { x: number; y: number },
  dragged: HTMLElement | null
) {
  for (const element of document.elementsFromPoint(x, y)) {
    if (dragged?.contains(element)) continue;
    const target = element.closest<HTMLElement>('[data-drop-id]');
    if (target) return target.dataset.dropId ?? null;
  }
  return null;
}
