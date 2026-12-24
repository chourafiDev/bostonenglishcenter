'use client';

import { Captions } from 'lucide-react';
import { useState } from 'react';
import { LessonCard } from '@/components/lesson/lesson-card';
import { Button } from '@/components/ui/button';
import { Transcript } from '@/components/video/transcript';
import { VideoControls } from '@/components/video/video-controls';
import { VideoStage } from '@/components/video/video-stage';
import type { Slide } from '@/data/lesson';
import { restaurantVideo, transcript } from '@/data/restaurant-video';
import { useYouTubePlayer } from '@/hooks/use-youtube-player';

export function VideoSlide({ slide }: { slide: Slide }) {
  const [isTextShown, setIsTextShown] = useState(false);
  const [containerRef, player] = useYouTubePlayer({
    videoId: restaurantVideo.youtubeId,
    initialDuration: restaurantVideo.duration,
  });

  return (
    <LessonCard
      label={slide.category}
      className="flex-1"
      bodyClassName="gap-3 sm:pt-5"
    >
      <div>
        <h2 className="text-2xl font-bold sm:text-3xl">{slide.title}</h2>
        <p className="mt-1 sm:text-lg">{slide.instruction}</p>
      </div>
      <div className="flex flex-1 gap-3 max-lg:flex-col">
        <VideoStage
          containerRef={containerRef}
          player={player}
          youtubeId={restaurantVideo.youtubeId}
          title={restaurantVideo.title}
          className="lg:min-h-64 lg:flex-1"
        />
        {isTextShown && (
          // On desktop the list takes the video's height and scrolls inside it.
          <div className="relative lg:w-80">
            <Transcript
              lines={transcript}
              time={player.time}
              onSelect={(time) => player.play(time)}
              className="max-lg:max-h-72 lg:absolute lg:inset-0"
            />
          </div>
        )}
      </div>
      <VideoControls player={player}>
        <Button
          variant="outline"
          aria-pressed={isTextShown}
          onClick={() => setIsTextShown(!isTextShown)}
          className="max-sm:size-12 max-sm:px-0"
        >
          <Captions aria-hidden />
          <span className="max-sm:sr-only">
            {isTextShown ? 'Hide text' : 'Show text'}
          </span>
        </Button>
      </VideoControls>
    </LessonCard>
  );
}
