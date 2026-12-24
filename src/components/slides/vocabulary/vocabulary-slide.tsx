'use client';

import { ChevronLeft, ChevronRight, Square, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { LessonCard } from '@/components/lesson/lesson-card';
import { Button } from '@/components/ui/button';
import type { Slide } from '@/data/lesson';
import { vocabulary } from '@/data/vocabulary';
import { useSpeech } from '@/hooks/use-speech';
import { cn } from '@/lib/utils';
import { WordIllustration } from './word-illustration';

export function VocabularySlide({ slide }: { slide: Slide }) {
  const [current, setCurrent] = useState(0);
  const { speaking, speak, toggle } = useSpeech();
  const { word, meaning } = vocabulary[current];
  const isSpeaking = speaking === word;

  function open(index: number) {
    setCurrent(index);
    speak(vocabulary[index].word);
  }

  return (
    <LessonCard
      label={slide.category}
      meta={`${current + 1} of ${vocabulary.length}`}
      className="flex-1"
      bodyClassName="@container gap-4 sm:pt-5"
    >
      <div>
        <h2 className="text-2xl font-bold sm:text-3xl">{slide.title}</h2>
        <p className="mt-1 sm:text-lg">{slide.instruction}</p>
      </div>

      <section
        aria-label={`Word ${current + 1}`}
        className="grid flex-1 overflow-hidden rounded-xl bg-muted @2xl:grid-cols-2"
      >
        <div
          key={word}
          className="relative h-44 bg-[#e4d8fd] sm:h-56 @2xl:h-auto @2xl:min-h-56"
        >
          <WordIllustration word={word} />
        </div>
        <div className="flex flex-col justify-center gap-4 p-4 sm:p-6">
          {/* Two lines are kept free, so the buttons never move. */}
          <div aria-live="polite" className="@2xl:min-h-32">
            <h3 className="text-3xl leading-tight font-bold text-balance sm:text-4xl">
              {word}
            </h3>
            <p className="mt-2 text-lg text-muted-foreground sm:text-xl">
              {meaning}
            </p>
          </div>
          <div className="flex gap-2">
            <Button size="lg" onClick={() => toggle(word)}>
              {isSpeaking ? (
                <Square className="fill-current" aria-hidden />
              ) : (
                <Volume2 aria-hidden />
              )}
              {isSpeaking ? 'Stop' : 'Listen'}
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="ml-auto size-14"
              aria-label="Previous word"
              disabled={current === 0}
              onClick={() => open(current - 1)}
            >
              <ChevronLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="size-14"
              aria-label="Next word"
              disabled={current === vocabulary.length - 1}
              onClick={() => open(current + 1)}
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
      </section>

      <ul role="list" aria-label="All words" className="flex flex-wrap gap-2">
        {vocabulary.map((item, index) => (
          <li key={item.word}>
            <button
              type="button"
              aria-current={index === current || undefined}
              onClick={() => open(index)}
              className={cn(
                'min-h-11 rounded-xl border-2 px-3.5 font-semibold transition-colors',
                index === current
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border hover:border-link'
              )}
            >
              {item.word}
            </button>
          </li>
        ))}
      </ul>
    </LessonCard>
  );
}
