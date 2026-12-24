'use client';

import { ListChecks, RotateCcw } from 'lucide-react';
import { useEffect } from 'react';
import { ExerciseStats } from '@/components/lesson/exercise-stats';
import { LessonCard } from '@/components/lesson/lesson-card';
import { Button } from '@/components/ui/button';
import { VideoControls } from '@/components/video/video-controls';
import { VideoStage } from '@/components/video/video-stage';
import type { Slide } from '@/data/lesson';
import {
  restaurantVideo,
  videoQuestions as questions,
} from '@/data/restaurant-video';
import { formatTime, useStopwatch } from '@/hooks/use-stopwatch';
import { useYouTubePlayer } from '@/hooks/use-youtube-player';
import { completeSlide } from '@/lib/progress';
import { QuestionPanel } from './question-panel';
import { useQuizGame } from './use-quiz-game';

/** A longer jump than this is the learner seeking, not the video playing. */
const MAX_TICK_SECONDS = 2;

export function QuizSlide({ slide }: { slide: Slide }) {
  const game = useQuizGame(questions);
  const { active, solved, isFinished, isSolvedAlone } = game;
  const { seconds, reset } = useStopwatch(active !== null && !solved[active]);
  const [containerRef, player] = useYouTubePlayer({
    videoId: restaurantVideo.youtubeId,
    initialDuration: restaurantVideo.duration,
    onTick(previous, current) {
      if (current - previous > MAX_TICK_SECONDS) return;
      const reached = questions.findIndex(
        ({ time }, index) =>
          time > previous && time <= current && !solved[index]
      );
      if (reached >= 0) openQuestion(reached);
    },
  });

  useEffect(() => {
    if (isSolvedAlone) completeSlide(slide.slug);
  }, [isSolvedAlone, slide.slug]);

  function openQuestion(index: number) {
    player.pause();
    player.seek(questions[index].time);
    game.open(index);
  }

  /** Playing on puts the open question away. */
  function playOn(from?: number) {
    game.close();
    player.play(from);
  }

  function continueFrom(index: number) {
    const next = questions[index + 1];
    // Two questions can share a pause: ask the second one before playing on.
    if (next?.time === questions[index].time && !solved[index + 1]) {
      game.open(index + 1);
      return;
    }
    game.close();
    if (!isFinished) player.play(questions[index].time);
  }

  function restart() {
    game.restart();
    reset();
    player.pause();
    player.seek(0);
  }

  const firstOpen = questions.findIndex((_, index) => !solved[index]);

  return (
    <LessonCard
      label={slide.category}
      meta={`${Object.keys(solved).length} of ${questions.length}`}
      className="flex-1"
      bodyClassName="@container gap-3 sm:py-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <h2 className="text-2xl font-bold">{slide.title}</h2>
        <ExerciseStats
          correct={game.correct}
          mistakes={game.mistakes}
          seconds={seconds}
        />
      </div>
      <VideoStage
        containerRef={containerRef}
        player={player}
        youtubeId={restaurantVideo.youtubeId}
        title={restaurantVideo.title}
        className="lg:min-h-50 lg:flex-1"
      />
      <VideoControls
        player={{ ...player, play: playOn }}
        markers={questions.map(({ time }, index) => ({
          time,
          isDone: !!solved[index],
        }))}
      />
      {active !== null ? (
        <QuestionPanel
          key={active}
          question={questions[active]}
          number={active + 1}
          total={questions.length}
          result={solved[active]}
          wrong={game.wrong}
          onAnswer={game.answer}
          onShowAnswer={game.showAnswer}
          onRewatch={() => playOn(questions[active].replayFrom)}
          onContinue={() => continueFrom(active)}
          onStep={(step) => openQuestion(active + step)}
        />
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-xl bg-muted py-2 pr-2 pl-4">
          <p role="status">
            {isFinished
              ? isSolvedAlone
                ? `All ${questions.length} answers found, with ${game.mistakes} ${game.mistakes === 1 ? 'mistake' : 'mistakes'} in ${formatTime(seconds)}.`
                : 'Quiz finished. Start again to find every answer yourself.'
              : 'Press play. The video stops by itself for each question.'}
          </p>
          {isFinished ? (
            <Button variant="outline" onClick={restart}>
              <RotateCcw aria-hidden />
              Start again
            </Button>
          ) : (
            <Button variant="outline" onClick={() => openQuestion(firstOpen)}>
              <ListChecks aria-hidden />
              Go to question {firstOpen + 1}
            </Button>
          )}
        </div>
      )}
    </LessonCard>
  );
}
