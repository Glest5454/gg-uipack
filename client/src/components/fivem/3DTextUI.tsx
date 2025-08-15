import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useFiveMEvents } from '@/hooks/use-fivem-events';
import type { UISettings, ThreeDTextUIOptions } from '@/types/fivem';

interface ThreeDTextUIProps {
  settings: UISettings;
}

export function ThreeDTextUI({ settings }: ThreeDTextUIProps) {
  const [threeDTextUI, setThreeDTextUI] = useState<{
    visible: boolean;
    data: ThreeDTextUIOptions | null;
  }>({
    visible: false,
    data: null,
  });

  const { onThreeDTextUI, onThreeDTextUIHide } = useFiveMEvents();

  useEffect(() => {
    const cleanupShow = onThreeDTextUI((data: ThreeDTextUIOptions) => {
      setThreeDTextUI({
        visible: true,
        data: {
          text: data.text || '',
          key: data.key || 'E',
          position: data.position || 'bottom-center',
          color: data.color || '#00ff00',
          style: data.style || 'gaming',
        },
      });
    });

    const cleanupHide = onThreeDTextUIHide(() => {
      setThreeDTextUI(prev => ({ ...prev, visible: false }));
    });

    return () => {
      cleanupShow();
      cleanupHide();
    };
  }, [onThreeDTextUI, onThreeDTextUIHide]);

  const getPositionClass = (position: string | undefined) => {
    switch (position) {
      case 'top-center':
        return 'top-6 left-1/2 transform -translate-x-1/2';
      case 'center':
        return 'top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2';
      case 'center-right':
        return 'top-1/2 right-6 transform -translate-y-1/2';
      case 'center-left':
        return 'top-1/2 left-6 transform -translate-y-1/2';
      case 'bottom-center':
      default:
        return 'bottom-6 left-1/2 transform -translate-x-1/2';
    }
  };

  const getBackgroundClass = () => {
    return settings.textUIBackground === 'transparent' 
      ? 'bg-black/30 backdrop-blur-sm' 
      : 'bg-black/70 backdrop-blur-lg';
  };

  const getThreeDTextUIStyleClass = () => {
    switch (threeDTextUI.data?.style || 'gaming') {
      case 'minimal':
        return {
          container: 'rounded-xl border-none shadow-sm',
          content: 'px-3 py-2 text-xs',
          key: 'w-6 h-6 text-xs',
          separator: 'hidden'
        };
      case 'modern':
        return {
          container: 'rounded-2xl border border-white/20 shadow-xl',
          content: 'px-5 py-3 text-sm',
          key: 'w-10 h-8 text-sm bg-gradient-to-br from-white/30 to-white/10',
          separator: 'w-px h-8 bg-gradient-to-b from-transparent via-white/30 to-transparent'
        };
      case 'gaming':
        return {
          container: 'rounded-lg border-2 border-cyan-400/30 shadow-2xl shadow-cyan-400/10',
          content: 'px-4 py-3 text-sm font-mono',
          key: 'w-8 h-8 text-sm bg-cyan-400/20 border border-cyan-400/40 text-cyan-300',
          separator: 'w-px h-6 bg-cyan-400/40'
        };
      case 'circular':
        return {
          container: 'rounded-full border border-white/20 shadow-xl',
          content: 'px-6 py-2 text-sm',
          key: 'w-8 h-8 text-sm bg-white/20 rounded-full border border-white/30',
          separator: 'w-px h-4 bg-white/30'
        };
      default:
        return {
          container: 'rounded-3xl border border-white/10 shadow-lg',
          content: 'px-4 py-3 text-sm',
          key: 'w-10 h-8 text-sm bg-white/30 border border-white/20',
          separator: 'w-px h-6 bg-white/20'
        };
    }
  };

  if (!threeDTextUI.visible || !threeDTextUI.data) return null;

  const styleConfig = getThreeDTextUIStyleClass();

  return (
    <div
      className={cn(
        'fixed z-50 animate-fade-in',
        getBackgroundClass(),
        styleConfig.container,
        getPositionClass(threeDTextUI.data.position)
      )}
      data-testid="3d-text-ui"
    >
      <div className={cn("flex items-center space-x-4", styleConfig.content)} data-testid="3d-text-ui-content">
        {/* Key indicator */}
        <div className={cn(
          "flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm",
          styleConfig.key
        )}>
          <span className={cn(
            "font-bold",
            threeDTextUI.data.style === 'gaming' ? 'text-cyan-300' : 'text-white'
          )}>
            {threeDTextUI.data.key}
          </span>
        </div>
        
        {/* Separator */}
        <div className={cn(styleConfig.separator)}></div>
        
        {/* Text content */}
        <div className={cn(
          "font-medium",
          threeDTextUI.data.style === 'gaming' ? 'text-cyan-100' : 'text-white/90'
        )}>
          {threeDTextUI.data.text}
        </div>
      </div>
      
      {/* 3D TextUI Indicator */}
      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg"></div>
      </div>
    </div>
  );
}
