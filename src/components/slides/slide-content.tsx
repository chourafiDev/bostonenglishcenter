import type { ComponentType } from 'react';
import type { Slide, SlideKind } from '@/data/lesson';
import { CoverSlide } from './cover-slide';
import { LanguageSlide } from './language-slide';
import { MatchSlide } from './match/match-slide';
import { OrderSlide } from './order/order-slide';
import { QuizSlide } from './quiz/quiz-slide';
import { VideoSlide } from './video-slide';
import { VocabularySlide } from './vocabulary/vocabulary-slide';

const slideComponents: Record<SlideKind, ComponentType<{ slide: Slide }>> = {
  cover: CoverSlide,
  match: MatchSlide,
  video: VideoSlide,
  quiz: QuizSlide,
  vocabulary: VocabularySlide,
  language: LanguageSlide,
  order: OrderSlide,
};

export function SlideContent({ slide }: { slide: Slide }) {
  const Component = slideComponents[slide.kind];
  return <Component slide={slide} />;
}
