import { useSyncExternalStore } from 'react';

/** Below this width the slide list and tools open as sheets (Tailwind's `lg`). */
const QUERY = '(max-width: 1023px)';

function subscribe(listener: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener('change', listener);
  return () => query.removeEventListener('change', listener);
}

export function useIsMobile() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false
  );
}
