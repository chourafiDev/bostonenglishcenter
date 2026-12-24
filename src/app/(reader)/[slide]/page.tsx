import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SlideContent } from '@/components/slides/slide-content';
import { slides } from '@/data/lesson';

interface SlidePageProps {
  params: Promise<{ slide: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return slides.map(({ slug }) => ({ slide: slug }));
}

async function findSlide(params: SlidePageProps['params']) {
  const { slide: slug } = await params;
  return slides.find((slide) => slide.slug === slug);
}

export async function generateMetadata({
  params,
}: SlidePageProps): Promise<Metadata> {
  const slide = await findSlide(params);
  return slide && slide.kind !== 'cover' ? { title: slide.title } : {};
}

export default async function SlidePage({ params }: SlidePageProps) {
  const slide = await findSlide(params);
  if (!slide) notFound();

  return (
    <div className="flex flex-1 animate-slide-enter flex-col">
      <SlideContent slide={slide} />
    </div>
  );
}
