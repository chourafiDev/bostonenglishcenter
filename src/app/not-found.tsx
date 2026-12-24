import type { Metadata } from 'next';
import Link from 'next/link';
import { LessonCard } from '@/components/lesson/lesson-card';
import { buttonVariants } from '@/components/ui/button';
import { slides } from '@/data/lesson';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="grid min-h-full place-items-center p-4">
      <LessonCard label="Page not found" className="w-full max-w-md">
        <h1 className="text-3xl font-bold">This slide doesn’t exist</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          The address may be wrong. You can start the lesson from the first
          slide.
        </p>
        <Link
          href={`/${slides[0].slug}`}
          className={buttonVariants({ size: 'lg', className: 'mt-6' })}
        >
          Go to the lesson
        </Link>
      </LessonCard>
    </main>
  );
}
