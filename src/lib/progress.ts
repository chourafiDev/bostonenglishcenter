import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'bec-restaurant-complaints-progress';
const EMPTY: readonly string[] = [];
const listeners = new Set<() => void>();

let completed: readonly string[] | null = null;

function read(): readonly string[] {
  if (completed) return completed;
  try {
    const saved: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? '[]'
    );
    completed = Array.isArray(saved)
      ? saved.filter((slug): slug is string => typeof slug === 'string')
      : EMPTY;
  } catch {
    completed = EMPTY;
  }
  return completed;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function completeSlide(slug: string) {
  const current = read();
  if (current.includes(slug)) return;
  completed = [...current, slug];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  } catch {
    // Storage can be blocked; progress still counts for this visit.
  }
  listeners.forEach((listener) => listener());
}

/** Slugs of the slides the learner has finished, remembered between visits. */
export function useCompletedSlides() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
