import { useState, useEffect } from 'react';
import { AlertTriangle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFiveMEvents } from '@/hooks/use-fivem-events';

interface AlertState {
  visible: boolean;
  title: string;
  message: string;
  buttons: string[];
  callback?: Function;
  icon?: string;
}

export function AlertDialog() {
  const [alert, setAlert] = useState<AlertState>({
    visible: false,
    title: '',
    message: '',
    buttons: [],
  });

  const { onAlert } = useFiveMEvents();

  useEffect(() => {
    const cleanup = onAlert((data) => {
      setAlert({
        visible: true,
        title: data.title,
        message: data.message,
        buttons: data.buttons,
        callback: data.callback,
      });
    });

    return cleanup;
  }, [onAlert]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && alert.visible) {
        handleButtonClick(0);
      }
    };

    if (alert.visible) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [alert.visible]);

  const handleButtonClick = (index: number) => {
    if (alert.callback) {
      alert.callback(index);
    }
    setAlert(prev => ({ ...prev, visible: false }));
  };

  const getButtonClass = (index: number, total: number) => {
    if (total === 1) {
      return 'bg-primary hover:bg-primary/90 text-primary-foreground';
    }
    
    if (index === 0) {
      return 'bg-muted hover:bg-muted/80 text-muted-foreground';
    }
    
    return 'bg-primary hover:bg-primary/90 text-primary-foreground';
  };

  if (!alert.visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      data-testid="alert-overlay"
    >
      <div className="bg-card rounded-3xl shadow-oneui max-w-md w-full p-6 animate-scale-in">
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center bg-primary/10">
            <AlertTriangle className="text-primary text-2xl h-8 w-8" />
          </div>
          <h3 className="text-xl font-semibold text-card-foreground mb-2" data-testid="alert-title">
            {alert.title}
          </h3>
          <p className="text-muted-foreground" data-testid="alert-message">
            {alert.message}
          </p>
        </div>
        <div className="flex space-x-3" data-testid="alert-buttons">
          {alert.buttons.map((button, index) => (
            <button
              key={index}
              onClick={() => handleButtonClick(index)}
              className={cn(
                'py-2 px-6 rounded-xl transition-all duration-300 hover:scale-105 flex-1',
                getButtonClass(index, alert.buttons.length)
              )}
              data-testid={`alert-button-${index}`}
            >
              {button}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
