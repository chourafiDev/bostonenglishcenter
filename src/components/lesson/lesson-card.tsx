import type { ReactNode } from 'react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface LessonCardProps {
  /** Left side of the coloured strip. */
  label?: ReactNode;
  /** Right side of the strip, e.g. "2 of 5". */
  meta?: ReactNode;
  /** Coral marks the card the learner is working on; lavender is the default. */
  tone?: 'lavender' | 'coral';
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

const tones = {
  lavender: 'bg-secondary text-secondary-foreground',
  coral: 'bg-coral text-coral-foreground',
};

/** The lesson's basic card: a coloured strip with a white body overlapping it. */
export function LessonCard({
  label,
  meta,
  tone = 'lavender',
  footer,
  children,
  className,
  bodyClassName,
}: LessonCardProps) {
  return (
    <Card
      className={cn(
        'isolate gap-0 overflow-visible rounded-2xl bg-transparent py-0 text-base shadow-soft ring-0',
        className
      )}
    >
      <CardHeader
        className={cn(
          '-mb-6 flex items-center justify-between gap-4 rounded-t-2xl px-5 pt-2.5 pb-8.5 font-semibold sm:px-6',
          tones[tone]
        )}
      >
        {label && <div>{label}</div>}
        {meta && <div className="text-right tabular-nums">{meta}</div>}
      </CardHeader>
      <CardContent
        className={cn(
          'relative flex min-h-0 flex-1 flex-col rounded-2xl bg-card p-5 sm:p-6',
          bodyClassName
        )}
      >
        {children}
        {footer && (
          <CardFooter className="mt-auto flex-wrap justify-between gap-3 border-0 bg-transparent p-0 pt-6">
            {footer}
          </CardFooter>
        )}
      </CardContent>
    </Card>
  );
}
