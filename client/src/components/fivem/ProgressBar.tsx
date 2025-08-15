import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useFiveMEvents } from '@/hooks/use-fivem-events';
import type { ProgressOptions } from '@/types/fivem';

export function ProgressBar() {
  const [progress, setProgress] = useState<{
    visible: boolean;
    label: string;
    duration: number;
    color: string;
    percent: number;
  }>({
    visible: false,
    label: '',
    duration: 0,
    color: 'primary',
    percent: 0,
  });

  const { onProgress } = useFiveMEvents();

  useEffect(() => {
    const cleanup = onProgress((data: ProgressOptions) => {
      setProgress({
        visible: true,
        label: data.label,
        duration: data.duration,
        color: data.color || 'primary',
        percent: 0,
      });

      // Animate progress
      let currentProgress = 0;
      const interval = data.duration / 100;
      const timer = setInterval(() => {
        currentProgress += 1;
        setProgress(prev => ({ ...prev, percent: currentProgress }));

        if (currentProgress >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setProgress(prev => ({ ...prev, visible: false }));
          }, 500);
        }
      }, interval);
    });

    return cleanup;
  }, [onProgress]);

  const getColorClass = (color: string) => {
    switch (color) {
      case 'success':
        return 'bg-success';
      case 'warning':
        return 'bg-warning';
      case 'error':
        return 'bg-destructive';
      case 'info':
        return 'bg-info';
      default:
        return 'bg-primary';
    }
  };

  if (!progress.visible) return null;

  return (
    <div
      className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-card rounded-2xl shadow-oneui p-6 min-w-80 animate-scale-in"
      data-testid="progress-bar"
    >
      <div className="text-card-foreground font-medium mb-3 text-center" data-testid="progress-label">
        {progress.label}
      </div>
      <div className="bg-muted rounded-full h-3 overflow-hidden">
        <div
          className={cn(
            'h-full rounded-full transition-all duration-100 ease-out',
            getColorClass(progress.color)
          )}
          style={{ width: `${progress.percent}%` }}
          data-testid="progress-fill"
        />
      </div>
      <div className="text-sm text-muted-foreground text-center mt-2" data-testid="progress-percent">
        {progress.percent}%
      </div>
    </div>
  );
}
