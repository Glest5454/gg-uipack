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
      case 'bottom-center':
      default:
        return 'bottom-6 left-1/2 transform -translate-x-1/2';
    }
  };

  if (!textUI.visible) return null;

  return (
    <div
      className={cn(
        'fixed z-40 bg-black/80 text-white px-6 py-3 rounded-2xl shadow-oneui backdrop-blur-sm border border-white/20 animate-fade-in',
        getPositionClass(textUI.position)
      )}
      data-testid="text-ui"
    >
      <div className="font-medium" data-testid="text-ui-content">
        {textUI.text}
      </div>
    </div>
  );
}
