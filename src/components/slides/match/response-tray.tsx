'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ReactNode, Ref } from 'react';
import { Button } from '@/components/ui/button';

interface ResponseTrayProps {
  ref: Ref<HTMLDivElement>;
  title: string;
  hasSteps: boolean;
  onStep: (step: 1 | -1) => void;
  children: ReactNode;
}

/** On narrow screens, holds one response at a time within reach of the thumb. */
export function ResponseTray({
  ref,
  title,
  hasSteps,
  onStep,
  children,
}: ResponseTrayProps) {
  return (
    <div
      ref={ref}
      className="sticky bottom-0 z-10 -mx-2 rounded-2xl bg-secondary p-2 text-secondary-foreground shadow-soft @2xl:hidden"
    >
      <div className="flex items-center justify-between pb-1">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Previous response"
          disabled={!hasSteps}
          onClick={() => onStep(-1)}
        >
          <ChevronLeft />
        </Button>
        <p className="font-semibold tabular-nums">{title}</p>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Next response"
          disabled={!hasSteps}
          onClick={() => onStep(1)}
        >
          <ChevronRight />
        </Button>
      </div>
      <div className="text-foreground">{children}</div>
    </div>
  );
}
