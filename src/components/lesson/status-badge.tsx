import { Badge } from '@/components/ui/badge';

export type Status =
  'not-started' | 'in-progress' | 'correct' | 'try-again' | 'done' | 'shown';

const statuses: Record<Status, { label: string; className: string }> = {
  'not-started': {
    label: 'Not started',
    className: 'border-blue-line bg-blue-tint text-blue',
  },
  'in-progress': {
    label: 'In progress',
    className: 'border-amber-line bg-amber-tint text-amber',
  },
  correct: {
    label: 'Correct',
    className: 'border-green-line bg-green-tint text-green',
  },
  'try-again': {
    label: 'Try again',
    className: 'border-red-line bg-red-tint text-red',
  },
  shown: {
    label: 'Answers shown',
    className: 'border-blue-line bg-blue-tint text-blue',
  },
  done: {
    label: 'Done',
    className: 'border-green-line bg-green-tint text-green',
  },
};

export function StatusBadge({ status }: { status: Status }) {
  const { label, className } = statuses[status];
  return (
    <Badge variant="outline" className={className}>
      {label}
    </Badge>
  );
}
