'use client';

import { MotionConfig } from 'motion/react';
import { useParams } from 'next/navigation';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { TooltipProvider } from '@/components/ui/tooltip';
import { getSlideIndex, slides } from '@/data/lesson';
import { DrawingLayer } from './drawing-layer';
import { LessonHeader } from './lesson-header';
import { MobileSlideBar } from './mobile-slide-bar';
import { SlideSidebar } from './slide-sidebar';
import { TeacherCueDialog } from './teacher-cue-dialog';
import { ToolButton } from './tool-button';
import { ToolsSheet } from './tools-sheet';
import { TopBar } from './top-bar';
import { useArrowNavigation } from './use-arrow-navigation';
import { useReaderTools } from './use-reader-tools';

const sidebarSize = {
  '--sidebar-width': '20rem',
  '--sidebar-width-icon': '4.75rem',
} as CSSProperties;

export function ReaderShell({ children }: { children: ReactNode }) {
  const { slide: currentSlug } = useParams<{ slide: string }>();
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const [isCueOpen, setIsCueOpen] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);

  useArrowNavigation(currentSlug);
  const tools = useReaderTools({
    isDrawing,
    onToggleDrawing: () => setIsDrawing(!isDrawing),
    onOpenTeacherCue: () => setIsCueOpen(true),
  });

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delay={300}>
        <SidebarProvider
          style={sidebarSize}
          className="h-dvh min-h-0 flex-col gap-3 p-3 pb-0 sm:gap-4 sm:p-4 sm:pb-0 lg:pb-4"
        >
          <TopBar
            currentSlug={currentSlug}
            onOpenTools={() => setIsToolsOpen(true)}
          />

          <div className="relative flex min-h-0 flex-1 gap-4">
            <div
              role="toolbar"
              aria-label="Lesson tools"
              aria-orientation="vertical"
              className="flex flex-col justify-center gap-2 max-lg:hidden"
            >
              {tools.map((tool) => (
                <ToolButton
                  key={tool.id}
                  icon={tool.icon}
                  label={tool.label}
                  aria-pressed={tool.isPressed}
                  onClick={tool.onSelect}
                />
              ))}
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <LessonHeader />
              {/* The key resets the scroll position and drawings on every slide. */}
              <main
                key={currentSlug}
                className="min-h-0 flex-1 overflow-y-auto max-lg:-mx-3 max-lg:-mt-1 max-lg:px-3 max-lg:pt-1 lg:rounded-2xl lg:shadow-soft"
              >
                <div className="relative flex min-h-full flex-col max-lg:pb-4">
                  {children}
                  <DrawingLayer
                    isActive={isDrawing}
                    onClose={() => setIsDrawing(false)}
                  />
                </div>
              </main>
            </div>

            <SlideSidebar currentSlug={currentSlug} />
          </div>

          <MobileSlideBar currentSlug={currentSlug} />
          <ToolsSheet
            tools={tools}
            open={isToolsOpen}
            onOpenChange={setIsToolsOpen}
          />
          <TeacherCueDialog
            cue={slides[getSlideIndex(currentSlug)].teacherCue}
            open={isCueOpen}
            onOpenChange={setIsCueOpen}
          />
        </SidebarProvider>
      </TooltipProvider>
    </MotionConfig>
  );
}
