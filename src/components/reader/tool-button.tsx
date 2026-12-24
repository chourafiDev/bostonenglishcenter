import type { LucideIcon } from 'lucide-react';
import type { ComponentProps } from 'react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface ToolButtonProps extends Omit<
  ComponentProps<typeof Button>,
  'children'
> {
  icon: LucideIcon;
  label: string;
  tooltipSide?: 'top' | 'right';
}

/** Icon button with its name in a tooltip. Turns solid while `aria-pressed`. */
export function ToolButton({
  icon: Icon,
  label,
  tooltipSide = 'right',
  ...props
}: ToolButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button variant="tool" size="icon" aria-label={label} {...props} />
        }
      >
        <Icon aria-hidden />
      </TooltipTrigger>
      <TooltipContent side={tooltipSide}>{label}</TooltipContent>
    </Tooltip>
  );
}
