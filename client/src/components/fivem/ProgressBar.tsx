import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useFiveMEvents } from '@/hooks/use-fivem-events';
import type { ProgressOptions, UISettings } from '@/types/fivem';

interface ProgressBarProps {
  settings: UISettings;
}

export function ProgressBar({ settings }: ProgressBarProps) {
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

  const renderHorizontalProgress = () => {
    const totalDots = 20;
    const filledDots = Math.floor((progress.percent / 100) * totalDots);
    
    return (
      <div className="progress-dots justify-center">
        {Array.from({ length: totalDots }, (_, index) => (
          <div
            key={index}
            className={cn(
              'progress-dot',
              index < filledDots 
                ? cn('opacity-100', getColorClass(progress.color))
                : 'bg-white/20 opacity-40'
            )}
          />
        ))}
      </div>
    );
  };

  const renderCircularProgress = () => {
    const circumference = 2 * Math.PI * 45;
    const strokeDashoffset = circumference - (progress.percent / 100) * circumference;

    return (
      <div className="flex items-center justify-center">
        <div className="relative">
          <svg className="w-32 h-32 -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="4"
              fill="transparent"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="url(#progressGradient)"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-300 ease-out"
            />
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" className={cn(
                  progress.color === 'success' ? 'stop-color-green-500' :
                  progress.color === 'error' ? 'stop-color-red-500' :
                  progress.color === 'warning' ? 'stop-color-yellow-500' :
                  progress.color === 'info' ? 'stop-color-blue-500' : 'stop-color-primary'
                )} />
                <stop offset="100%" className={cn(
                  progress.color === 'success' ? 'stop-color-green-400' :
                  progress.color === 'error' ? 'stop-color-red-400' :
                  progress.color === 'warning' ? 'stop-color-yellow-400' :
                  progress.color === 'info' ? 'stop-color-blue-400' : 'stop-color-primary/80'
                )} />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{progress.percent}%</div>
              <div className="text-sm text-white/70">{progress.label}</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (!progress.visible) return null;

  if (settings?.progressBarStyle === 'circular') {
    return (
      <div
        className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 animate-scale-in"
        data-testid="progress-bar"
      >
        {renderCircularProgress()}
      </div>
    );
  }

  return (
    <div
      className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-black/60 backdrop-blur-lg border border-white/10 rounded-3xl shadow-lg p-6 min-w-80 animate-scale-in"
      data-testid="progress-bar"
    >
      <div className="text-white font-medium mb-4 text-center" data-testid="progress-label">
        {progress.label}
      </div>
      
      {renderHorizontalProgress()}
      
      <div className="text-sm text-white/70 text-center mt-3" data-testid="progress-percent">
        {progress.percent}%
      </div>
    </div>
  );
}
