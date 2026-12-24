'use client';

import { ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSidebar } from '@/components/ui/sidebar';
import { SlideNavigator } from './slide-navigator';

/** Bottom bar on phones and tablets. Its counter opens the slide list. */
export function MobileSlideBar({ currentSlug }: { currentSlug: string }) {
  const { setOpenMobile } = useSidebar();

  return (
    <div className="-mx-3 border-t bg-card px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:-mx-4 sm:px-4 lg:hidden">
      <SlideNavigator
        currentSlug={currentSlug}
        renderCounter={(counter) => (
          <Button
            variant="ghost"
            className="px-3"
            onClick={() => setOpenMobile(true)}
          >
            {counter}
            <ChevronUp aria-hidden />
            <span className="sr-only">Open slide list</span>
          </Button>
        )}
      />
    </div>
  );
}
