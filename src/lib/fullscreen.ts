import { useSyncExternalStore } from 'react';

function subscribe(listener: () => void) {
  document.addEventListener('fullscreenchange', listener);
  return () => document.removeEventListener('fullscreenchange', listener);
}

const noSubscription = () => () => {};

export function useFullscreen() {
  const isFullscreen = useSyncExternalStore(
    subscribe,
    () => document.fullscreenElement !== null,
    () => false
  );
  // iPhones have no fullscreen support for pages, so the button is hidden there.
  const isSupported = useSyncExternalStore(
    noSubscription,
    () => document.fullscreenEnabled === true,
    () => true
  );

  function toggle() {
    const change = document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen();
    // The browser may refuse; the button simply keeps its state.
    change.catch(() => {});
  }

  return { isFullscreen, isSupported, toggle };
}
