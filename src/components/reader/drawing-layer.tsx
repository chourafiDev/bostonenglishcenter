'use client';

import { Trash2, Undo2, X } from 'lucide-react';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ToolButton } from './tool-button';

interface Point {
  x: number;
  y: number;
}

interface DrawingLayerProps {
  /** While inactive, drawings stay visible but clicks reach the slide. */
  isActive: boolean;
  onClose: () => void;
}

interface Stroke {
  color: string;
  points: Point[];
}

const colors = [
  { name: 'Violet', value: '#9654f5' },
  { name: 'Coral', value: '#ee5a5c' },
  { name: 'Green', value: '#1f9d5b' },
];

const LINE_WIDTH = 4;

/** Transparent canvas over the slide for annotating it during a class. */
export function DrawingLayer({ isActive, onClose }: DrawingLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [color, setColor] = useState(colors[0].value);
  const [strokes, setStrokes] = useState<Stroke[]>([]);

  useEffect(() => {
    const parent = canvasRef.current?.parentElement;
    if (!parent) return;
    const observer = new ResizeObserver(() =>
      setSize({ width: parent.offsetWidth, height: parent.offsetHeight })
    );
    observer.observe(parent);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const ratio = window.devicePixelRatio;
    canvas.width = size.width * ratio;
    canvas.height = size.height * ratio;
    context.scale(ratio, ratio);
    context.lineWidth = LINE_WIDTH;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    for (const { color, points } of strokes) {
      context.strokeStyle = color;
      context.beginPath();
      context.moveTo(points[0].x, points[0].y);
      for (const { x, y } of points) context.lineTo(x, y);
      context.stroke();
    }
  }, [strokes, size]);

  function getPoint(event: PointerEvent): Point {
    return { x: event.nativeEvent.offsetX, y: event.nativeEvent.offsetY };
  }

  function startStroke(event: PointerEvent<HTMLCanvasElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    const point = getPoint(event);
    setStrokes((current) => [...current, { color, points: [point] }]);
  }

  function extendStroke(event: PointerEvent<HTMLCanvasElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const point = getPoint(event);
    setStrokes((current) => {
      const last = current.at(-1);
      if (!last) return current;
      return [
        ...current.slice(0, -1),
        { ...last, points: [...last.points, point] },
      ];
    });
  }

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden
        className={cn(
          'absolute inset-0 z-20 size-full',
          isActive ? 'cursor-crosshair touch-none' : 'pointer-events-none'
        )}
        onPointerDown={startStroke}
        onPointerMove={extendStroke}
      />
      {isActive && (
        <div
          role="toolbar"
          aria-label="Drawing tools"
          className="fixed bottom-24 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-3xl border border-border bg-card p-1.5 shadow-lg lg:bottom-6"
        >
          {colors.map(({ name, value }) => (
            <Button
              key={value}
              variant="ghost"
              size="icon"
              aria-label={`${name} pen`}
              aria-pressed={color === value}
              onClick={() => setColor(value)}
            >
              <span
                className={cn(
                  'size-6 rounded-full ring-offset-3 ring-offset-card transition',
                  color === value && 'ring-2 ring-foreground'
                )}
                style={{ backgroundColor: value }}
              />
            </Button>
          ))}
          <ToolButton
            tooltipSide="top"
            icon={Undo2}
            label="Undo"
            disabled={strokes.length === 0}
            onClick={() => setStrokes((current) => current.slice(0, -1))}
          />
          <ToolButton
            tooltipSide="top"
            icon={Trash2}
            label="Clear drawing"
            disabled={strokes.length === 0}
            onClick={() => setStrokes([])}
          />
          <ToolButton
            tooltipSide="top"
            icon={X}
            label="Stop drawing"
            onClick={onClose}
          />
        </div>
      )}
    </>
  );
}
