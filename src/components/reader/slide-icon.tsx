import {
  BookOpenText,
  CirclePlay,
  ListChecks,
  MessagesSquare,
  Puzzle,
  TextCursorInput,
  Utensils,
  type LucideProps,
} from 'lucide-react';
import type { SlideKind } from '@/data/lesson';

const icons = {
  cover: Utensils,
  match: Puzzle,
  video: CirclePlay,
  quiz: ListChecks,
  vocabulary: BookOpenText,
  language: MessagesSquare,
  order: TextCursorInput,
} satisfies Record<SlideKind, unknown>;

export function SlideIcon({
  kind,
  ...props
}: LucideProps & { kind: SlideKind }) {
  const Icon = icons[kind];
  return <Icon aria-hidden {...props} />;
}
