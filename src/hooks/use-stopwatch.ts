import { useCallback, useEffect, useState } from 'react';

/** Counts whole seconds while `isRunning` is true. */
export function useStopwatch(isRunning: boolean) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(id);
  }, [isRunning]);

  const reset = useCallback(() => setSeconds(0), []);
  return { seconds, reset };
}

export function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
