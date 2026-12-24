import { ArrowRight } from 'lucide-react';
import { NextSlideLink } from '@/components/reader/next-slide-link';
import { LessonCard } from '@/components/lesson/lesson-card';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { lesson, type Slide } from '@/data/lesson';
import { CoverIllustration } from './cover-illustration';

export function CoverSlide({ slide }: { slide: Slide }) {
  return (
    <LessonCard
      tone="coral"
      label={lesson.unit}
      meta={`Lesson ${lesson.number}`}
      className="flex-1"
      bodyClassName="justify-center"
    >
      <div className="grid items-center gap-4 md:grid-cols-2 md:gap-10 md:px-4 lg:px-8">
        <div className="max-md:order-2">
          <h2 className="text-[2.75rem] leading-none font-bold sm:text-6xl xl:text-7xl">
            {slide.title}
          </h2>
          <p className="mt-3 max-w-md sm:mt-5 text-lg text-muted-foreground sm:text-xl">
            {slide.instruction}
          </p>
          <NextSlideLink
            currentSlug={slide.slug}
            className={cn(
              buttonVariants({
                size: 'lg',
                className: 'mt-5 max-sm:w-full sm:mt-8',
              })
            )}
          >
            Start lesson
            <ArrowRight aria-hidden />
          </NextSlideLink>
        </div>
        <CoverIllustration className="mx-auto w-full max-w-56 md:max-w-lg" />
      </div>
    </LessonCard>
  );
}
