import {
  GraduationCap,
  Maximize,
  Minimize,
  Moon,
  Pencil,
  Sun,
  type LucideIcon,
} from 'lucide-react';
import { useFullscreen } from '@/lib/fullscreen';
import { toggleTheme, useTheme } from '@/lib/theme';

export interface ReaderTool {
  id: string;
  label: string;
  icon: LucideIcon;
  onSelect: () => void;
  /** Only set for tools that stay on until pressed again. */
  isPressed?: boolean;
}

interface Options {
  isDrawing: boolean;
  onToggleDrawing: () => void;
  onOpenTeacherCue: () => void;
}

/** One list of tools, shared by the desktop rail and the mobile menu. */
export function useReaderTools({
  isDrawing,
  onToggleDrawing,
  onOpenTeacherCue,
}: Options): ReaderTool[] {
  const theme = useTheme();
  const fullscreen = useFullscreen();

  const tools: ReaderTool[] = [
    {
      id: 'draw',
      label: isDrawing ? 'Stop drawing' : 'Draw on the slide',
      icon: Pencil,
      onSelect: onToggleDrawing,
      isPressed: isDrawing,
    },
    {
      id: 'cue',
      label: 'Teacher Cue',
      icon: GraduationCap,
      onSelect: onOpenTeacherCue,
    },
    {
      id: 'theme',
      label: theme === 'dark' ? 'Light mode' : 'Dark mode',
      icon: theme === 'dark' ? Sun : Moon,
      onSelect: toggleTheme,
    },
  ];

  if (fullscreen.isSupported) {
    tools.push({
      id: 'fullscreen',
      label: fullscreen.isFullscreen ? 'Exit fullscreen' : 'Fullscreen',
      icon: fullscreen.isFullscreen ? Minimize : Maximize,
      onSelect: fullscreen.toggle,
    });
  }

  return tools;
}
