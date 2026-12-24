import { X } from 'lucide-react';
import { LessonCard } from '@/components/lesson/lesson-card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';

interface TeacherCueDialogProps {
  cue: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TeacherCueDialog({
  cue,
  open,
  onOpenChange,
}: TeacherCueDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="bg-transparent p-0 ring-0 sm:max-w-120"
      >
        <LessonCard
          label={
            <DialogTitle className="font-semibold">Teacher Cue</DialogTitle>
          }
          meta={
            <DialogClose
              render={
                <Button variant="ghost" size="icon-sm" aria-label="Close" />
              }
            >
              <X />
            </DialogClose>
          }
        >
          <DialogDescription className="text-lg leading-relaxed text-foreground">
            {cue}
          </DialogDescription>
        </LessonCard>
      </DialogContent>
    </Dialog>
  );
}
