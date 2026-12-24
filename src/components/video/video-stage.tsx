import { LoaderCircle, Play } from 'lucide-react';
import Image from 'next/image';
import type { Ref } from 'react';
import type { VideoPlayerControls } from '@/hooks/use-youtube-player';
import { cn } from '@/lib/utils';

interface VideoStageProps {
  containerRef: Ref<HTMLDivElement>;
  player: VideoPlayerControls;
  youtubeId: string;
  title: string;
  className?: string;
}

/** Black stage filled by the player, which centres the video in it by itself. */
export function VideoStage({
  containerRef,
  player,
  youtubeId,
  title,
  className,
}: VideoStageProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl bg-black max-lg:aspect-video',
        className
      )}
    >
      {/* YouTube puts its iframe in here, so React must leave it empty. */}
      <div ref={containerRef} className="absolute inset-0" />

      {(player.status === 'idle' || player.status === 'loading') && (
        <button
          type="button"
          aria-label={`Play video: ${title}`}
          onClick={() => player.play()}
          className="group absolute inset-0"
        >
          <Image
            src={`https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`}
            alt=""
            fill
            unoptimized
            loading="eager"
            className="object-contain"
          />
          <span className="absolute inset-0 grid place-items-center bg-black/25">
            <span className="grid size-20 place-items-center rounded-full bg-white text-black shadow-lg transition-transform group-hover:scale-105">
              {player.status === 'loading' ? (
                <LoaderCircle className="size-9 animate-spin" aria-hidden />
              ) : (
                <Play className="ml-1 size-9 fill-current" aria-hidden />
              )}
            </span>
          </span>
        </button>
      )}

      {player.status === 'error' && (
        <div
          role="alert"
          className="absolute inset-0 grid place-content-center gap-2 bg-black p-4 text-center text-white"
        >
          <p className="font-semibold">The video could not be loaded.</p>
          <a
            href={`https://www.youtube.com/watch?v=${youtubeId}`}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4"
          >
            Watch it on YouTube
          </a>
        </div>
      )}
    </div>
  );
}
