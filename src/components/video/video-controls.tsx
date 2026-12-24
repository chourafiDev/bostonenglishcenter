import { Pause, Play, RotateCcw } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { formatTime } from '@/hooks/use-stopwatch';
import type { VideoPlayerControls } from '@/hooks/use-youtube-player';
import { cn } from '@/lib/utils';

interface VideoControlsProps {
  player: VideoPlayerControls;
  /** Points on the timeline, such as the quiz questions. */
  markers?: { time: number; isDone: boolean }[];
  children?: ReactNode;
}

/** Play bar below the video, so nothing ever covers YouTube's player. */
export function VideoControls({
  player,
  markers = [],
  children,
}: VideoControlsProps) {
  const { time, duration, isPlaying } = player;

  return (
    <div className="flex items-center gap-2">
      <Button
        size="icon"
        aria-label={isPlaying ? 'Pause' : 'Play'}
        onClick={() => (isPlaying ? player.pause() : player.play())}
      >
        {isPlaying ? (
          <Pause className="fill-current" />
        ) : (
          <Play className="fill-current" />
        )}
      </Button>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Back 5 seconds"
        title="Back 5 seconds"
        onClick={() => player.seek(Math.max(0, time - 5))}
      >
        <RotateCcw />
      </Button>
      <div className="relative flex h-11 min-w-0 flex-1 items-center">
        <div
          aria-hidden
          className="absolute inset-x-0 h-2 overflow-hidden rounded-full bg-secondary"
        >
          <div
            className="h-full bg-primary"
            style={{ width: `${(time / duration) * 100}%` }}
          />
        </div>
        {markers.map((marker, index) => (
          <span
            key={index}
            aria-hidden
            className={cn(
              'absolute size-3.5 -translate-x-1/2 rounded-full border-2 border-card',
              marker.isDone ? 'bg-green' : 'bg-coral'
            )}
            style={{ left: `${(marker.time / duration) * 100}%` }}
          />
        ))}
        <input
          type="range"
          aria-label="Position in the video"
          aria-valuetext={`${formatTime(Math.floor(time))} of ${formatTime(Math.floor(duration))}`}
          min={0}
          max={duration}
          step={1}
          value={time}
          onChange={(event) => player.seek(event.target.valueAsNumber)}
          className="video-range absolute inset-0 size-full cursor-pointer appearance-none bg-transparent"
        />
      </div>
      <span className="pl-1 font-semibold whitespace-nowrap tabular-nums">
        {formatTime(Math.floor(time))}
        <span className="font-normal text-muted-foreground max-sm:hidden">
          {' '}
          / {formatTime(Math.floor(duration))}
        </span>
      </span>
      {children}
    </div>
  );
}
