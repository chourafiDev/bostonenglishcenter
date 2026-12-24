'use client';

import { Square, Volume2 } from 'lucide-react';
import { LessonCard } from '@/components/lesson/lesson-card';
import { apologies } from '@/data/apologies';
import type { Slide } from '@/data/lesson';
import { useSpeech } from '@/hooks/use-speech';
import { cn } from '@/lib/utils';

export function LanguageSlide({ slide }: { slide: Slide }) {
  const { speaking, toggle } = useSpeech();

  return (
    <LessonCard
      label={slide.category}
      className="flex-1"
      bodyClassName="@container gap-4 sm:pt-5"
    >
      <div>
        <h2 className="text-2xl font-bold text-balance sm:text-3xl">
          {slide.title}
        </h2>
        <p className="mt-1 sm:text-lg">{slide.instruction}</p>
      </div>
      <div className="grid flex-1 gap-3 @3xl:grid-cols-3">
        {apologies.map(({ title, speaker, description, example, phrases }) => (
          <section
            key={title}
            aria-label={title}
            className="flex flex-col rounded-xl bg-muted p-3"
          >
            <h3 className="px-1 text-xl font-bold">{title}</h3>
            <p className="px-1 text-muted-foreground">{description}</p>
            <PhraseButton
              text={example}
              isSpeaking={speaking === example}
              onClick={() => toggle(example)}
              className={cn(
                'mt-2 mb-3 rounded-2xl py-2.5 font-semibold',
                speaker === 'Staff'
                  ? 'rounded-bl-none bg-secondary text-secondary-foreground'
                  : 'rounded-br-none bg-coral text-coral-foreground'
              )}
            />
            <ul
              role="list"
              className="grid gap-1.5 @lg:grid-cols-2 @3xl:grid-cols-1"
            >
              {phrases.map((phrase) => (
                <li key={phrase}>
                  <PhraseButton
                    text={phrase}
                    isSpeaking={speaking === phrase}
                    onClick={() => toggle(phrase)}
                    className={cn(
                      'h-full rounded-xl border-2 bg-card',
                      speaking === phrase
                        ? 'border-link'
                        : 'border-transparent hover:border-link'
                    )}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </LessonCard>
  );
}

interface PhraseButtonProps {
  text: string;
  isSpeaking: boolean;
  onClick: () => void;
  className: string;
}

/** A phrase that is read aloud when pressed, and stops when pressed again. */
function PhraseButton({
  text,
  isSpeaking,
  onClick,
  className,
}: PhraseButtonProps) {
  const Icon = isSpeaking ? Square : Volume2;
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex min-h-11 w-full items-center gap-2.5 px-3 py-1.5 text-left leading-snug transition-colors',
        className
      )}
    >
      <Icon
        className={cn('size-5 shrink-0', isSpeaking && 'fill-current')}
        aria-hidden
      />
      <span className="sr-only">{isSpeaking ? 'Stop: ' : 'Listen: '}</span>
      {text}
    </button>
  );
}
