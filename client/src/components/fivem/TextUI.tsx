import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useFiveMEvents } from '@/hooks/use-fivem-events';
import type { TextUIOptions, UISettings } from '@/types/fivem';

interface TextUIProps {
  settings: UISettings;
}

export function TextUI({ settings }: TextUIProps) {
  const [textUI, setTextUI] = useState<{
    visible: boolean;
    text: string;
    position: string;
  }>({
    visible: false,
    text: '',
    position: settings.textUIPosition,
  });

  const { onTextUI, onTextUIHide } = useFiveMEvents();

  useEffect(() => {
    const cleanupShow = onTextUI((data: TextUIOptions) => {
      setTextUI({
        visible: true,
        text: data.text,
        position: data.position || settings.textUIPosition,
      });
    });

    const cleanupHide = onTextUIHide(() => {
      setTextUI(prev => ({ ...prev, visible: false }));
    });

    return () => {
      cleanupShow();
      cleanupHide();
    };
  }, [onTextUI, onTextUIHide, settings.textUIPosition]);

  const getPositionClass = (position: string) => {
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

  const getTextUIStyleClass = () => {
    switch (settings.textUIStyle) {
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

  if (!textUI.visible) return null;

  const styleConfig = getTextUIStyleClass();

  return (
    <div
      className={cn(
        'fixed z-40 animate-fade-in',
        getBackgroundClass(),
        styleConfig.container,
        getPositionClass(textUI.position)
      )}
      data-testid="text-ui"
    >
      <div className={cn("flex items-center space-x-4", styleConfig.content)} data-testid="text-ui-content">
        {/* Key indicator */}
        <div className={cn(
          "flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm",
          styleConfig.key
        )}>
          <span className={cn(
            "font-bold",
            settings.textUIStyle === 'gaming' ? 'text-cyan-300' : 'text-white'
          )}>E</span>
        </div>
        
        {/* Separator */}
        <div className={cn(styleConfig.separator)}></div>
        
        {/* Text content */}
        <div className={cn(
          "font-medium",
          settings.textUIStyle === 'gaming' ? 'text-cyan-100' : 'text-white/90'
        )}>
          {textUI.text}
        </div>
      </div>
    </div>
  );
}
