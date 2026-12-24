import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { getSlideIndex, slides } from '@/data/lesson';
import { completeSlide } from '@/lib/progress';

const IGNORED =
  'input, textarea, select, [role=dialog], [contenteditable], [data-own-arrow-keys]';

/** Left and right arrow keys move between slides, unless a control needs them. */
export function useArrowNavigation(currentSlug: string) {
  const router = useRouter();

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      )
        return;
      if (event.target instanceof Element && event.target.closest(IGNORED))
        return;

      const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (!step) return;

      const index = getSlideIndex(currentSlug);
      const target = slides[index + step];
      if (!target) return;
      if (step === 1 && slides[index].completedBy === 'moving-on') {
        completeSlide(currentSlug);
      }
      router.push(`/${target.slug}`);
    }

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentSlug, router]);
}
