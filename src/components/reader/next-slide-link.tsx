'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { getSlideIndex, slides } from '@/data/lesson';
import { completeSlide } from '@/lib/progress';

interface NextSlideLinkProps {
  currentSlug: string;
  className: string;
  children: ReactNode;
}

/** Goes to the next slide, marking this one done if moving on is all it takes. */
export function NextSlideLink({
  currentSlug,
  className,
  children,
}: NextSlideLinkProps) {
  const index = getSlideIndex(currentSlug);
  const next = slides[index + 1];

  if (!next) {
    return (
      <button type="button" disabled className={className}>
        {children}
      </button>
    );
  }

  return (
    <Link
      href={`/${next.slug}`}
      onClick={() => {
        if (slides[index].completedBy === 'moving-on')
          completeSlide(currentSlug);
      }}
      className={className}
    >
      {children}
    </Link>
  );
}
