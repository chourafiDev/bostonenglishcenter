'use client';

import { Eye, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { ExerciseStats } from '@/components/lesson/exercise-stats';
import { LessonCard } from '@/components/lesson/lesson-card';
import { StatusBadge, type Status } from '@/components/lesson/status-badge';
import { Button } from '@/components/ui/button';
import type { Slide } from '@/data/lesson';
import { neighbourComplaints as pairs } from '@/data/neighbour-complaints';
import { formatTime, useStopwatch } from '@/hooks/use-stopwatch';
import { completeSlide } from '@/lib/progress';
import type { AnswerState } from '@/components/lesson/answer-colors';
import { AnswerTile } from '@/components/lesson/answer-tile';
import { matchCardClass } from './match-card';
import { ResponseCard } from './response-card';
import { ResponseTray } from './response-tray';
import { useMatchGame } from './use-match-game';

/** Fixed, so the server and the browser render the same first round. */
const firstOrder = [2, 4, 0, 1, 3];

export function MatchSlide({ slide }: { slide: Slide }) {
  const game = useMatchGame(firstOrder);
  const { order, solved, selected, wrong, isFinished, isSolvedAlone } = game;
  const { seconds, reset } = useStopwatch(game.hasStarted && !isFinished);
  const [target, setTarget] = useState<number | null>(null);
  const [trayStep, setTrayStep] = useState(0);
  const trayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isSolvedAlone) completeSlide(slide.slug);
  }, [isSolvedAlone, slide.slug]);

  const remaining = order.filter((response) => !solved[response]);
  const trayIndex = trayStep % Math.max(remaining.length, 1);
  const trayResponse = remaining.at(trayIndex);

  let status: Status = game.hasStarted ? 'in-progress' : 'not-started';
  if (wrong) status = 'try-again';
  if (isFinished) status = isSolvedAlone ? 'done' : 'shown';

  function getState(kind: 'complaint' | 'response', id: number): AnswerState {
    if (solved[id]) return solved[id];
    if (wrong?.[kind] === id) return 'wrong';
    if (kind === 'complaint' && target === id) return 'target';
    return selected[kind] === id ? 'selected' : 'idle';
  }

  function selectComplaint(complaint: number) {
    if (solved[complaint]) return;
    // The response in the tray is already in hand, so one tap is enough.
    const isTrayVisible = !!trayRef.current?.getClientRects().length;
    game.select(
      isTrayVisible ? { complaint, response: trayResponse } : { complaint }
    );
  }

  function renderResponse(response: number) {
    return (
      <ResponseCard
        text={pairs[response].response}
        state={getState('response', response)}
        onSelect={() => game.select({ response })}
        onDragOver={(complaint) =>
          setTarget(complaint !== null && !solved[complaint] ? complaint : null)
        }
        onDrop={(complaint) => {
          setTarget(null);
          if (complaint !== null && !solved[complaint])
            game.select({ complaint, response });
        }}
      />
    );
  }

  return (
    <LessonCard
      label={slide.category}
      meta={`${Object.keys(solved).length} of ${pairs.length}`}
      className="flex-1"
      footer={
        <>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <StatusBadge status={status} />
            {isFinished && (
              <p>
                {isSolvedAlone
                  ? `All matched in ${formatTime(seconds)}. Now read the pairs aloud.`
                  : 'Read the answers, then start again.'}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            {!isFinished && (
              <Button variant="outline" onClick={game.showAnswers}>
                <Eye aria-hidden />
                Show answers
              </Button>
            )}
            {(game.hasStarted || isFinished) && (
              <Button
                variant="outline"
                size={isFinished ? 'default' : 'icon'}
                aria-label="Start again"
                onClick={() => {
                  game.restart();
                  reset();
                  setTrayStep(0);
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
      <div
        className="@container flex flex-1 flex-col"
        onKeyDown={(event) => {
          if (event.key === 'Escape') game.clearSelection();
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <h2 className="text-2xl font-bold text-balance sm:text-3xl">
            {slide.title}
          </h2>
          <ExerciseStats
            correct={game.correct}
            mistakes={game.mistakes}
            seconds={seconds}
          />
        </div>
        <p className="mt-1 sm:text-lg">
          <span className="@max-2xl:hidden">{slide.instruction}</span>
          <span className="@2xl:hidden">
            {isFinished
              ? 'Read the pairs aloud with a partner.'
              : 'Tap the complaint that fits the response below.'}
          </span>
        </p>

        <div className="mt-3 grid flex-1 content-start gap-2 @max-2xl:mb-4 @2xl:grid-cols-2 @2xl:gap-x-8 @2xl:gap-y-2">
          <h3 className="font-semibold text-muted-foreground @max-2xl:hidden">
            Tenant
          </h3>
          <h3 className="font-semibold text-muted-foreground @max-2xl:hidden">
            Neighbour
          </h3>

          <ul role="list" className="contents">
            {pairs.map((pair, id) => {
              const state = getState('complaint', id);
              return (
                <li
                  key={pair.complaint}
                  data-drop-id={id}
                  className="relative @2xl:col-start-1 @2xl:row-(--row)"
                  style={rowStyle(id)}
                >
                  <button
                    type="button"
                    aria-pressed={state === 'selected'}
                    aria-disabled={!!solved[id]}
                    onClick={() => selectComplaint(id)}
                    className={matchCardClass(
                      state,
                      solved[id] && 'h-auto @2xl:h-full @max-2xl:rounded-b-none'
                    )}
                  >
                    <AnswerTile state={state}>{id + 1}</AnswerTile>
                    {pair.complaint}
                  </button>
                  {solved[id] && (
                    <>
                      <p
                        className={matchCardClass(
                          state,
                          'h-auto min-h-0 rounded-t-none pt-0 pb-3 pl-15 @2xl:hidden'
                        )}
                      >
                        {pair.response}
                      </p>
                      <span
                        aria-hidden
                        className={`absolute top-1/2 left-full h-0.5 w-8 @max-2xl:hidden ${solved[id] === 'correct' ? 'bg-green-line' : 'bg-blue-line'}`}
                      />
                    </>
                  )}
                </li>
              );
            })}
          </ul>

          <ul role="list" className="contents @max-2xl:hidden">
            {order.map((response, row) => {
              return (
                <motion.li
                  key={response}
                  layout="position"
                  layoutDependency={order}
                  transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
                  className="col-start-2 row-(--row)"
                  style={rowStyle(row)}
                >
                  {renderResponse(response)}
                </motion.li>
              );
            })}
          </ul>
        </div>

        {trayResponse !== undefined && (
          <ResponseTray
            ref={trayRef}
            title={
              wrong
                ? 'Not a match. Try again.'
                : `Response ${trayIndex + 1} of ${remaining.length}`
            }
            hasSteps={remaining.length > 1}
            onStep={(step) =>
              setTrayStep(
                (trayIndex + step + remaining.length) % remaining.length
              )
            }
          >
            <div key={trayResponse}>{renderResponse(trayResponse)}</div>
          </ResponseTray>
        )}

        <p role="status" className="sr-only">
          {wrong
            ? 'Not a match. Try again.'
            : game.correct > 0 && `${game.correct} of ${pairs.length} matched.`}
        </p>
      </div>
    </LessonCard>
  );
}

/** Row 1 holds the column headings. */
function rowStyle(row: number) {
  return { '--row': row + 2 } as Record<string, number>;
}
