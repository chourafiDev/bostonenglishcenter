import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { loadYouTubeApi, PLAYING, type YouTubePlayer } from '@/lib/youtube';

const TICK_MS = 150;

interface Options {
  videoId: string;
  initialDuration: number;
  /** Called while playing with the previous and the current second. */
  onTick?: (previous: number, current: number) => void;
}

export type VideoPlayerControls = ReturnType<typeof useYouTubePlayer>[1];

/**
 * A YouTube player that is created on the first play, so the page stays light.
 * Returns the ref for its (empty) container and the controls.
 */
export function useYouTubePlayer({
  videoId,
  initialDuration,
  onTick,
}: Options) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const lastTime = useRef(0);
  /** What the learner asked for last, which may be while the player loads. */
  const wantsToPlay = useRef(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>(
    'idle'
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(initialDuration);

  useEffect(() => () => playerRef.current?.destroy(), []);

  const tick = useEffectEvent(() => {
    const current = playerRef.current?.getCurrentTime() ?? 0;
    const previous = lastTime.current;
    lastTime.current = current;
    setTime(current);
    onTick?.(previous, current);
  });

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => tick(), TICK_MS);
    return () => clearInterval(id);
  }, [isPlaying]);

  function moveTo(seconds: number) {
    lastTime.current = seconds;
    setTime(seconds);
  }

  async function create() {
    setStatus('loading');
    try {
      const api = await loadYouTubeApi();
      if (!containerRef.current) return;
      const target = document.createElement('div');
      containerRef.current.replaceChildren(target);

      const player = new api.Player(target, {
        host: 'https://www.youtube-nocookie.com',
        videoId,
        width: '100%',
        height: '100%',
        playerVars: { controls: 0, fs: 0, playsinline: 1, rel: 0 },
        events: {
          onReady: () => {
            playerRef.current = player;
            setStatus('ready');
            setDuration(player.getDuration() || initialDuration);
            player.seekTo(lastTime.current, true);
            if (wantsToPlay.current) player.playVideo();
            else player.pauseVideo();
          },
          onStateChange: ({ data }) => {
            setIsPlaying(data === PLAYING);
            // The video has its own subtitles; YouTube's would cover them.
            if (data === PLAYING) player.unloadModule?.('captions');
          },
          onError: () => setStatus('error'),
        },
      });
    } catch {
      setStatus('error');
    }
  }

  const controls = {
    status,
    isPlaying,
    time,
    duration,
    play(from?: number) {
      wantsToPlay.current = true;
      if (from !== undefined) moveTo(from);
      const player = playerRef.current;
      if (player) {
        if (from !== undefined) player.seekTo(from, true);
        player.playVideo();
      } else if (status !== 'loading') {
        void create();
      }
    },
    pause() {
      wantsToPlay.current = false;
      playerRef.current?.pauseVideo();
    },
    seek(seconds: number) {
      moveTo(seconds);
      playerRef.current?.seekTo(seconds, true);
    },
  };

  return [containerRef, controls] as const;
}
