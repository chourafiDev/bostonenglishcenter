'use client';

import { ArrowRight, Eye, RotateCcw } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { ExerciseStats } from '@/components/lesson/exercise-stats';
import { LessonCard } from '@/components/lesson/lesson-card';
import { StatusBadge, type Status } from '@/components/lesson/status-badge';
import { Button } from '@/components/ui/button';
import type { Slide } from '@/data/lesson';
import { restaurantComplaints } from '@/data/restaurant-complaints';
import { formatTime, useStopwatch } from '@/hooks/use-stopwatch';
import { completeSlide } from '@/lib/progress';
import { SentenceSteps } from './sentence-steps';
import { useOrderGame } from './use-order-game';
import { WordPuzzle } from './word-puzzle';

const sentences = restaurantComplaints.map(({ sentence }) =>
  sentence.split(' ')
);
const firstBanks = restaurantComplaints.map(({ firstOrder }) => firstOrder);

export function OrderSlide({ slide }: { slide: Slide }) {
  const game = useOrderGame(firstBanks);
  const { puzzles, puzzle, current, isFinished, isSolvedAlone } = game;
  const { seconds, reset } = useStopwatch(game.hasStarted && !isFinished);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (isSolvedAlone) completeSlide(slide.slug);
  }, [isSolvedAlone, slide.slug]);

  useEffect(() => {
    if (isFinished) panelRef.current?.focus();
  }, [isFinished]);

  let status: Status = game.hasStarted ? 'in-progress' : 'not-started';
  if (puzzle.isWrong) status = 'try-again';
  else if (isFinished) status = isSolvedAlone ? 'done' : 'shown';
  else if (puzzle.result === 'correct') status = 'correct';

  function open(index: number) {
    game.open(index);
    // The pressed button may disappear; keyboard users go on from the panel.
    panelRef.current?.focus();
  }

  function openNext() {
    const isOpen = ({ result }: { result?: string }) => !result;
    const next = puzzles.findIndex((item, i) => i > current && isOpen(item));
    open(next >= 0 ? next : puzzles.findIndex(isOpen));
  }

  return (
    <LessonCard
      label={slide.category}
      meta={`${game.finished} of ${puzzles.length}`}
      className="flex-1"
      footer={
        <>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <StatusBadge status={status} />
            {isFinished && (
              <p>
                {isSolvedAlone
                  ? `All correct in ${formatTime(seconds)}. Now read the sentences aloud.`
                  : 'Read the sentences, then start again.'}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            {!puzzle.result && (
              <Button variant="outline" onClick={game.showAnswer}>
                <Eye aria-hidden />
                Show answer
              </Button>
            )}
            {game.hasStarted && (
              <Button
                variant="outline"
                size={isFinished ? 'default' : 'icon'}
                aria-label="Start again"
                onClick={() => {
                  game.restart();
                  reset();
                  panelRef.current?.focus();
                }}
              >
                <RotateCcw aria-hidden />
                {isFinished && 'Start again'}
              </Button>
            )}
          </div>
        </>
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <h2 className="text-2xl font-bold sm:text-3xl">{slide.title}</h2>
        <ExerciseStats
          correct={game.correct}
          mistakes={game.mistakes}
          seconds={seconds}
        />
      </div>
      <p className="mt-1 sm:text-lg">{slide.instruction}</p>

      <section
        ref={panelRef}
        tabIndex={-1}
        aria-label={isFinished ? 'All sentences' : `Sentence ${current + 1}`}
        className="mt-3 flex flex-1 flex-col gap-5 rounded-xl bg-muted p-3 outline-none sm:p-4"
      >
        {isFinished ? (
          <ol className="grid flex-1 content-center gap-2 sm:grid-cols-2">
            {sentences.map((words, index) => (
              <li
                key={index}
                className="flex gap-3 rounded-xl bg-card px-4 py-3 font-semibold sm:text-lg"
              >
                <span className="text-muted-foreground">{index + 1}</span>
                {words.join(' ')}
              </li>
            ))}
          </ol>
        ) : (
          <>
            <SentenceSteps puzzles={puzzles} current={current} onOpen={open} />
            <div
              key={current}
              className="flex flex-1 flex-col justify-center gap-6 motion-safe:animate-slide-enter"
            >
              <WordPuzzle
                words={sentences[current]}
                puzzle={puzzle}
                onPlace={game.place}
                onRemove={game.remove}
              />
              {puzzle.result && (
                <Button
                  size="lg"
                  ref={(button: HTMLElement | null) => button?.focus()}
                  onClick={openNext}
                  className="self-center"
                >
                  Next sentence
                  <ArrowRight aria-hidden />
                </Button>
              )}
            </div>
            <p role="status" className="min-h-6 text-center font-semibold">
              {puzzle.isWrong && (
                <span className="text-red">
                  Not quite. The words in the right place stay. Try again.
                </span>
              )}
              {puzzle.result === 'correct' && (
                <span className="text-green">Correct! Now say it aloud.</span>
              )}
              {puzzle.result === 'shown' && (
                <span className="text-blue">
                  This is the answer. Say it aloud.
                </span>
              )}
            </p>
          </>
        )}
      </section>
    </LessonCard>
  );
}
