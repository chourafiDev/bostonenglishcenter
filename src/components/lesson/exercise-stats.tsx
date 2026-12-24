import { Check, Timer, X, type LucideIcon } from 'lucide-react';
import { formatTime } from '@/hooks/use-stopwatch';

interface ExerciseStatsProps {
  correct: number;
  mistakes: number;
  seconds: number;
}

/** Running score shown beside an exercise's title. */
export function ExerciseStats({
  correct,
  mistakes,
  seconds,
}: ExerciseStatsProps) {
  return (
    <dl className="flex items-center gap-4 font-semibold tabular-nums">
      <Stat
        icon={Check}
        label="Correct"
        value={correct}
        className="text-green"
      />
      <Stat icon={X} label="Mistakes" value={mistakes} className="text-red" />
      <Stat
        icon={Timer}
        label="Time"
        value={formatTime(seconds)}
        className="text-muted-foreground"
      />
    </dl>
  );
}

interface StatProps {
  icon: LucideIcon;
  label: string;
  value: number | string;
  className: string;
}

function Stat({ icon: Icon, label, value, className }: StatProps) {
  return (
    <div title={label} className={`flex items-center gap-1.5 ${className}`}>
      <dt>
        <Icon className="size-5" strokeWidth={2.5} aria-hidden />
        <span className="sr-only">{label}</span>
      </dt>
      <dd>{value}</dd>
    </div>
  );
}
