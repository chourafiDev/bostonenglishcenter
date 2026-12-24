import { X } from 'lucide-react';
import { LessonCard } from '@/components/lesson/lesson-card';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
} from '@/components/ui/sheet';
import type { ReaderTool } from './use-reader-tools';

interface ToolsSheetProps {
  tools: ReaderTool[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** The lesson tools on phones and tablets. */
export function ToolsSheet({ tools, open, onOpenChange }: ToolsSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        showCloseButton={false}
        className="border-0 bg-transparent shadow-none"
      >
        <LessonCard
          label={
            <SheetTitle className="font-semibold text-inherit">
              Lesson tools
            </SheetTitle>
          }
          meta={
            <SheetClose
              render={
                <Button variant="ghost" size="icon-sm" aria-label="Close" />
              }
            >
              <X />
            </SheetClose>
          }
          bodyClassName="rounded-b-none p-2 pb-[max(1rem,env(safe-area-inset-bottom))]"
        >
          <ul className="flex flex-col gap-1">
            {tools.map(({ id, label, icon: Icon, onSelect }) => (
              <li key={id}>
                <Button
                  variant="ghost"
                  className="h-auto w-full justify-start gap-3 rounded-2xl p-2"
                  onClick={() => {
                    onOpenChange(false);
                    onSelect();
                  }}
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                    <Icon aria-hidden />
                  </span>
                  {label}
                </Button>
              </li>
            ))}
          </ul>
        </LessonCard>
      </SheetContent>
    </Sheet>
  );
}
