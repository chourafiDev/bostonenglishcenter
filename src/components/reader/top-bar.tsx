import { Layers, Menu } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { SlideNavigator } from './slide-navigator';

interface TopBarProps {
  currentSlug: string;
  onOpenTools: () => void;
}

export function TopBar({ currentSlug, onOpenTools }: TopBarProps) {
  return (
    <header className="flex items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
      <a
        href="https://bostonenglishcenter.com"
        className="flex items-center gap-3 text-lg font-bold"
      >
        <span className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground">
          <Layers className="size-6" aria-hidden />
        </span>
        Boston English Center
      </a>
      <div className="max-lg:hidden">
        <SlideNavigator currentSlug={currentSlug} />
      </div>
      <a
        href="https://bostonenglishcenter.com/bookTrial"
        className={cn(
          buttonVariants({
            variant: 'outline',
            className: 'justify-self-end max-lg:hidden',
          })
        )}
      >
        Book a free trial class
      </a>
      <Button
        variant="tool"
        size="icon"
        aria-label="Open lesson tools"
        onClick={onOpenTools}
        className="lg:hidden"
      >
        <Menu aria-hidden />
      </Button>
    </header>
  );
}
