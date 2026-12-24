'use client';

import { Check, X } from 'lucide-react';
import * as motion from 'motion/react-client';
import Link from 'next/link';
import { LessonCard } from '@/components/lesson/lesson-card';
import { Button } from '@/components/ui/button';
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from '@/components/ui/progress';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import { slides, type Slide } from '@/data/lesson';
import { useCompletedSlides } from '@/lib/progress';
import { cn } from '@/lib/utils';
import { SlideIcon } from './slide-icon';

/** Slide navigation: a collapsible panel on desktop, a bottom sheet on phones. */
export function SlideSidebar({ currentSlug }: { currentSlug: string }) {
  const { state, isMobile, setOpenMobile } = useSidebar();
  const completed = useCompletedSlides();
  const doneCount = slides.filter((slide) =>
    completed.includes(slide.slug)
  ).length;
  const isCollapsed = state === 'collapsed' && !isMobile;

  return (
    <Sidebar
      side="right"
      collapsible="icon"
      className="absolute h-full group-data-[side=right]:border-l-0 *:data-[slot=sidebar-inner]:bg-transparent"
    >
      <LessonCard
        label={!isCollapsed && 'Slides'}
        meta={
          isMobile ? (
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Close slide list"
              onClick={() => setOpenMobile(false)}
            >
              <X />
            </Button>
          ) : (
            <SidebarTrigger className="-mx-2 group-data-[collapsible=icon]:-mx-1 [&_svg]:rotate-180" />
          )
        }
        className="min-h-0 flex-1"
        bodyClassName="p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:p-2 max-lg:rounded-b-none"
      >
        <nav aria-label="Slides" className="flex min-h-0 flex-1 flex-col">
          <SidebarContent>
            <SidebarMenu className="gap-1">
              {slides.map((slide, index) => (
                <SlideMenuItem
                  key={slide.slug}
                  slide={slide}
                  number={index + 1}
                  isCurrent={slide.slug === currentSlug}
                  isDone={completed.includes(slide.slug)}
                  onSelect={() => setOpenMobile(false)}
                />
              ))}
            </SidebarMenu>
          </SidebarContent>
        </nav>
        {!isCollapsed && (
          <SidebarFooter className="mx-2 mt-2 border-t px-0 pt-4 pb-3 whitespace-nowrap">
            <Progress
              value={doneCount}
              max={slides.length}
              className="gap-2.5 **:data-[slot=progress-track]:h-2.5 **:data-[slot=progress-track]:bg-secondary"
            >
              <ProgressLabel className="text-base font-semibold">
                Lesson progress
              </ProgressLabel>
              <ProgressValue className="text-base font-semibold text-foreground">
                {() => `${doneCount} of ${slides.length}`}
              </ProgressValue>
            </Progress>
          </SidebarFooter>
        )}
      </LessonCard>
    </Sidebar>
  );
}

interface SlideMenuItemProps {
  slide: Slide;
  number: number;
  isCurrent: boolean;
  isDone: boolean;
  onSelect: () => void;
}

function SlideMenuItem({
  slide,
  number,
  isCurrent,
  isDone,
  onSelect,
}: SlideMenuItemProps) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={isCurrent}
        tooltip={{ children: slide.title, side: 'left' }}
        render={
          <Link
            href={`/${slide.slug}`}
            aria-current={isCurrent ? 'page' : undefined}
            onClick={onSelect}
          />
        }
        className="relative isolate h-auto gap-3 overflow-visible rounded-2xl text-base group-data-[collapsible=icon]:size-15! data-active:bg-transparent data-active:text-primary-foreground data-active:hover:bg-transparent data-active:hover:text-primary-foreground [&_svg]:size-5 [&>span:last-child]:overflow-visible [&>span:last-child]:whitespace-normal"
      >
        {isCurrent && (
          <motion.span
            layoutId="current-slide"
            className="absolute inset-0 -z-10 rounded-2xl bg-primary"
            transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }}
          />
        )}
        <span
          className={cn(
            'relative grid size-11 shrink-0 place-items-center rounded-xl transition-colors',
            isCurrent
              ? 'bg-secondary text-secondary-foreground'
              : 'bg-background text-muted-foreground'
          )}
        >
          <SlideIcon kind={slide.kind} />
          {isDone && (
            <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full border border-green-line bg-green-tint text-green">
              <Check className="size-3!" strokeWidth={3} aria-hidden />
            </span>
          )}
        </span>
        <span className="min-w-0 group-data-[collapsible=icon]:sr-only">
          <span className="block text-sm font-normal opacity-75">
            Slide {number}
            {isDone && <span className="sr-only">, done</span>}
          </span>
          <span className="block leading-snug font-semibold">
            {slide.title}
          </span>
        </span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
