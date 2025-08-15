import { useState, useEffect } from 'react';
import { X, Settings as SettingsIcon, Bell, Type, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { UISettings } from '@/types/fivem';

interface SettingsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  settings: UISettings;
  onSettingsChange: (settings: UISettings) => void;
}

export function SettingsDialog({ isOpen, onClose, settings, onSettingsChange }: SettingsDialogProps) {
  const [localSettings, setLocalSettings] = useState<UISettings>(settings);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const handleSave = () => {
    onSettingsChange(localSettings);
    onClose();
  };

  const handleReset = () => {
    const defaultSettings: UISettings = {
      notificationPosition: 'top-right',
      textUIPosition: 'bottom-center',
      animationSpeed: 0.3,
    };
    setLocalSettings(defaultSettings);
  };

  const getPositionButtonClass = (currentPos: string, buttonPos: string) => {
    return cn(
      'bg-card border-2 py-3 px-4 rounded-xl transition-all duration-300 text-sm',
      currentPos === buttonPos
        ? 'border-primary bg-primary/10'
        : 'border-border hover:border-primary'
    );
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      data-testid="settings-overlay"
    >
      <div className="bg-card rounded-3xl shadow-oneui max-w-2xl w-full p-6 animate-scale-in max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-semibold text-card-foreground flex items-center">
            <SettingsIcon className="text-primary mr-3 h-6 w-6" />
            Settings
          </h3>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground text-2xl"
            data-testid="settings-close"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Notification Settings */}
          <div className="bg-surface rounded-2xl p-4">
            <h4 className="font-semibold text-surface-foreground mb-4 flex items-center">
              <Bell className="text-primary mr-2 h-5 w-5" />
              Notification Position
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setLocalSettings(prev => ({ ...prev, notificationPosition: 'top-right' }))}
                className={getPositionButtonClass(localSettings.notificationPosition, 'top-right')}
                data-testid="notification-pos-top-right"
              >
                Top Right
              </button>
              <button
                onClick={() => setLocalSettings(prev => ({ ...prev, notificationPosition: 'top-left' }))}
                className={getPositionButtonClass(localSettings.notificationPosition, 'top-left')}
                data-testid="notification-pos-top-left"
              >
                Top Left
              </button>
              <button
                onClick={() => setLocalSettings(prev => ({ ...prev, notificationPosition: 'bottom-right' }))}
                className={getPositionButtonClass(localSettings.notificationPosition, 'bottom-right')}
                data-testid="notification-pos-bottom-right"
              >
                Bottom Right
              </button>
              <button
                onClick={() => setLocalSettings(prev => ({ ...prev, notificationPosition: 'bottom-left' }))}
                className={getPositionButtonClass(localSettings.notificationPosition, 'bottom-left')}
                data-testid="notification-pos-bottom-left"
              >
                Bottom Left
              </button>
            </div>
          </div>

          {/* Text UI Settings */}
          <div className="bg-surface rounded-2xl p-4">
            <h4 className="font-semibold text-surface-foreground mb-4 flex items-center">
              <Type className="text-primary mr-2 h-5 w-5" />
              Text UI Position
            </h4>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setLocalSettings(prev => ({ ...prev, textUIPosition: 'top-center' }))}
                className={getPositionButtonClass(localSettings.textUIPosition, 'top-center')}
                data-testid="textui-pos-top-center"
              >
                Top Center
              </button>
              <button
                onClick={() => setLocalSettings(prev => ({ ...prev, textUIPosition: 'center' }))}
                className={getPositionButtonClass(localSettings.textUIPosition, 'center')}
                data-testid="textui-pos-center"
              >
                Center
              </button>
              <button
                onClick={() => setLocalSettings(prev => ({ ...prev, textUIPosition: 'bottom-center' }))}
                className={getPositionButtonClass(localSettings.textUIPosition, 'bottom-center')}
                data-testid="textui-pos-bottom-center"
              >
                Bottom Center
              </button>
            </div>
          </div>

          {/* Animation Settings */}
          <div className="bg-surface rounded-2xl p-4">
            <h4 className="font-semibold text-surface-foreground mb-4 flex items-center">
              <Sparkles className="text-primary mr-2 h-5 w-5" />
              Animation Speed
            </h4>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">Slow</span>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.1"
                value={localSettings.animationSpeed}
                onChange={(e) => setLocalSettings(prev => ({ ...prev, animationSpeed: parseFloat(e.target.value) }))}
                className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                data-testid="animation-speed-slider"
              />
              <span className="text-sm text-muted-foreground">Fast</span>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 mt-8">
          <button
            onClick={handleReset}
            className="bg-muted hover:bg-muted/80 text-muted-foreground py-2 px-6 rounded-xl transition-all duration-300"
            data-testid="settings-reset"
          >
            Reset
          </button>
          <button
            onClick={handleSave}
            className="bg-primary text-primary-foreground py-2 px-6 rounded-xl hover:bg-primary/90 transition-all duration-300"
            data-testid="settings-save"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
