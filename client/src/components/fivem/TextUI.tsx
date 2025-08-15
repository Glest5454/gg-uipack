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

  if (!textUI.visible) return null;

  return (
    <div
      className={cn(
        'fixed z-40 bg-black/90 backdrop-blur-lg border border-white/10 rounded-3xl shadow-lg animate-fade-in',
        getPositionClass(textUI.position)
      )}
      data-testid="text-ui"
    >
      <div className="flex items-center space-x-4 px-4 py-3" data-testid="text-ui-content">
        {/* Key indicator - separate */}
        <div className="flex-shrink-0 w-10 h-8 bg-white/30 rounded-lg flex items-center justify-center border border-white/20 shadow-sm">
          <span className="text-white font-bold text-sm">E</span>
        </div>
        
        {/* Separator */}
        <div className="w-px h-6 bg-white/20"></div>
        
        {/* Text content */}
        <div className="text-white/90 font-medium text-sm">
          {textUI.text}
        </div>
      </div>
    </div>
  );
}
