import { useEffect, useRef } from 'react';
import type { TranscriptLine } from '@/data/restaurant-video';
import { cn } from '@/lib/utils';

interface TranscriptProps {
  lines: TranscriptLine[];
  time: number;
  onSelect: (time: number) => void;
  className?: string;
}

/** The conversation as text. It follows the video, and a click jumps to a line. */
export function Transcript({
  lines,
  time,
  onSelect,
  className,
}: TranscriptProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const current = lines.findLastIndex((line) => line.time <= time);

  useEffect(() => {
    const list = listRef.current;
    const line = list?.children[current];
    if (!list || !(line instanceof HTMLElement)) return;
    // Scrolls the list only; scrollIntoView would move the whole slide too.
    list.scrollTo({
      top: line.offsetTop - (list.clientHeight - line.offsetHeight) / 2,
      behavior: 'smooth',
    });
  }, [current]);

  return (
    <ol
      ref={listRef}
      aria-label="Transcript"
      className={cn(
        'relative flex flex-col gap-1 overflow-y-auto rounded-xl bg-muted p-2',
        className
      )}
    >
      {lines.map((line, index) => (
        <li key={line.time}>
          <button
            type="button"
            aria-current={index === current || undefined}
            onClick={() => onSelect(line.time)}
            className={cn(
              'w-full rounded-lg px-3 py-2 text-left leading-snug transition-colors',
              index === current
                ? 'bg-secondary text-secondary-foreground'
                : 'hover:bg-foreground/5'
            )}
          >
            <span className="block font-semibold">{line.speaker}</span>
            {line.text}
          </button>
        </li>
      ))}
    </ol>
  );
}
