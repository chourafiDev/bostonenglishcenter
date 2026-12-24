import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { getSlideIndex, slides } from '@/data/lesson';
import { NextSlideLink } from './next-slide-link';

interface SlideNavigatorProps {
  currentSlug: string;
  /** Replaces the plain counter, e.g. with a button that opens the slide list. */
  renderCounter?: (counter: ReactNode) => ReactNode;
}

export function SlideNavigator({
  currentSlug,
  renderCounter,
}: SlideNavigatorProps) {
  const index = getSlideIndex(currentSlug);
  const counter = (
    <span className="tabular-nums">
      <span className="sr-only">Slide </span>
      {index + 1} / {slides.length}
    </span>
  );

  return (
    <div className="flex items-center justify-between gap-2">
      <PreviousSlideLink slug={slides[index - 1]?.slug} />
      <div className="px-3 font-semibold">
        {renderCounter ? renderCounter(counter) : counter}
      </div>
      <NextSlideLink
        currentSlug={currentSlug}
        className={cn(
          // The cover has its own "Start lesson" button, so this one steps back.
          buttonVariants({
            variant: slides[index].kind === 'cover' ? 'outline' : 'default',
          })
        )}
      >
        <span>
          Next<span className="max-sm:sr-only"> slide</span>
        </span>
        <ArrowRight aria-hidden />
      </NextSlideLink>
    </div>
  );
}

function PreviousSlideLink({ slug }: { slug: string | undefined }) {
  const content = (
    <>
      <ArrowLeft aria-hidden />
      <span className="max-sm:sr-only">Previous</span>
    </>
  );

  return slug ? (
    <Link
      href={`/${slug}`}
      className={cn(buttonVariants({ variant: 'outline' }))}
    >
      {content}
    </Link>
  ) : (
    <Button variant="outline" disabled>
      {content}
    </Button>
  );
}
