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
      notificationGradientBg: false,
      progressBarStyle: 'horizontal',
      textUIBackground: 'semi-transparent',
      textUIStyle: 'default',
      contextMenuStyle: 'default',
      contextMenuBackground: 'default',
    };
    setLocalSettings(defaultSettings);
  };

  const getPositionButtonClass = (currentPos: string, buttonPos: string) => {
    return cn(
      'border-2 py-3 px-4 rounded-xl transition-all duration-300 text-sm font-medium',
      currentPos === buttonPos
        ? 'border-primary bg-primary/20 text-white'
        : 'border-white/20 bg-white/5 text-white/80 hover:border-primary hover:bg-white/10'
    );
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      data-testid="settings-overlay"
    >
      <div className="bg-black/60 backdrop-blur-lg border border-white/10 rounded-3xl shadow-lg max-w-2xl w-full p-6 animate-scale-in max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-semibold text-white flex items-center">
            <SettingsIcon className="text-primary mr-3 h-6 w-6" />
            Settings
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition text-white"
            data-testid="settings-close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Notification Settings */}
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
            <h4 className="font-semibold text-white mb-4 flex items-center">
              <Bell className="text-primary mr-2 h-5 w-5" />
              Notification Position
            </h4>
            <div className="grid grid-cols-2 gap-2">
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
              <button
                onClick={() => setLocalSettings(prev => ({ ...prev, notificationPosition: 'center-right' }))}
                className={getPositionButtonClass(localSettings.notificationPosition, 'center-right')}
                data-testid="notification-pos-center-right"
              >
                Center Right
              </button>
              <button
                onClick={() => setLocalSettings(prev => ({ ...prev, notificationPosition: 'center-left' }))}
                className={getPositionButtonClass(localSettings.notificationPosition, 'center-left')}
                data-testid="notification-pos-center-left"
              >
                Center Left
              </button>
              <button
                onClick={() => setLocalSettings(prev => ({ ...prev, notificationPosition: 'center' }))}
                className={getPositionButtonClass(localSettings.notificationPosition, 'center')}
                data-testid="notification-pos-center"
              >
                Center
              </button>
            </div>
          </div>

          {/* Text UI Settings */}
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
            <h4 className="font-semibold text-white mb-4 flex items-center">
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
              <button
                onClick={() => setLocalSettings(prev => ({ ...prev, textUIPosition: 'center-right' }))}
                className={getPositionButtonClass(localSettings.textUIPosition, 'center-right')}
                data-testid="textui-pos-center-right"
              >
                Center Right
              </button>
              <button
                onClick={() => setLocalSettings(prev => ({ ...prev, textUIPosition: 'center-left' }))}
                className={getPositionButtonClass(localSettings.textUIPosition, 'center-left')}
                data-testid="textui-pos-center-left"
              >
                Center Left
              </button>
            </div>
          </div>

          {/* Notification Advanced Settings */}
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
            <h4 className="font-semibold text-white mb-4 flex items-center">
              <Bell className="text-primary mr-2 h-5 w-5" />
              Notification Settings
            </h4>
            <div className="flex items-center justify-between">
              <span className="text-white/80 text-sm">Gradient Background</span>
              <button
                onClick={() => setLocalSettings(prev => ({ ...prev, notificationGradientBg: !prev.notificationGradientBg }))}
                className={cn(
                  'w-12 h-6 rounded-full transition-all duration-300 flex items-center',
                  localSettings.notificationGradientBg ? 'bg-primary' : 'bg-white/20'
                )}
                data-testid="notification-gradient-toggle"
              >
                <div className={cn(
                  'w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-300',
                  localSettings.notificationGradientBg ? 'translate-x-6' : 'translate-x-0.5'
                )} />
              </button>
            </div>
          </div>

          {/* Progress Bar Settings */}
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
            <h4 className="font-semibold text-white mb-4 flex items-center">
              <Sparkles className="text-primary mr-2 h-5 w-5" />
              Progress Bar Style
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setLocalSettings(prev => ({ ...prev, progressBarStyle: 'horizontal' }))}
                className={getPositionButtonClass(localSettings.progressBarStyle, 'horizontal')}
                data-testid="progress-style-horizontal"
              >
                Horizontal
              </button>
              <button
                onClick={() => setLocalSettings(prev => ({ ...prev, progressBarStyle: 'circular' }))}
                className={getPositionButtonClass(localSettings.progressBarStyle, 'circular')}
                data-testid="progress-style-circular"
              >
                Circular
              </button>
            </div>
          </div>

          {/* Text UI Advanced Settings */}
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
            <h4 className="font-semibold text-white mb-4 flex items-center">
              <Type className="text-primary mr-2 h-5 w-5" />
              Text UI Advanced
            </h4>
            <div className="space-y-4">
              <div>
                <span className="text-white/80 text-sm block mb-2">Background</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setLocalSettings(prev => ({ ...prev, textUIBackground: 'transparent' }))}
                    className={getPositionButtonClass(localSettings.textUIBackground, 'transparent')}
                    data-testid="textui-bg-transparent"
                  >
                    Transparent
                  </button>
                  <button
                    onClick={() => setLocalSettings(prev => ({ ...prev, textUIBackground: 'semi-transparent' }))}
                    className={getPositionButtonClass(localSettings.textUIBackground, 'semi-transparent')}
                    data-testid="textui-bg-semi"
                  >
                    Semi-Transparent
                  </button>
                </div>
              </div>
              <div>
                <span className="text-white/80 text-sm block mb-2">Style</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setLocalSettings(prev => ({ ...prev, textUIStyle: 'default' }))}
                    className={getPositionButtonClass(localSettings.textUIStyle, 'default')}
                    data-testid="textui-style-default"
                  >
                    Default
                  </button>
                  <button
                    onClick={() => setLocalSettings(prev => ({ ...prev, textUIStyle: 'minimal' }))}
                    className={getPositionButtonClass(localSettings.textUIStyle, 'minimal')}
                    data-testid="textui-style-minimal"
                  >
                    Minimal
                  </button>
                  <button
                    onClick={() => setLocalSettings(prev => ({ ...prev, textUIStyle: 'modern' }))}
                    className={getPositionButtonClass(localSettings.textUIStyle, 'modern')}
                    data-testid="textui-style-modern"
                  >
                    Modern
                  </button>
                  <button
                    onClick={() => setLocalSettings(prev => ({ ...prev, textUIStyle: 'gaming' }))}
                    className={getPositionButtonClass(localSettings.textUIStyle, 'gaming')}
                    data-testid="textui-style-gaming"
                  >
                    Gaming
                  </button>
                  <button
                    onClick={() => setLocalSettings(prev => ({ ...prev, textUIStyle: 'circular' }))}
                    className={getPositionButtonClass(localSettings.textUIStyle, 'circular')}
                    data-testid="textui-style-circular"
                  >
                    Circular
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Context Menu Settings */}
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
            <h4 className="font-semibold text-white mb-4 flex items-center">
              <SettingsIcon className="text-primary mr-2 h-5 w-5" />
              Context Menu Settings
            </h4>
            <div className="space-y-4">
              <div>
                <span className="text-white/80 text-sm block mb-2">Style</span>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setLocalSettings(prev => ({ ...prev, contextMenuStyle: 'default' }))}
                    className={getPositionButtonClass(localSettings.contextMenuStyle, 'default')}
                    data-testid="context-style-default"
                  >
                    Default
                  </button>
                  <button
                    onClick={() => setLocalSettings(prev => ({ ...prev, contextMenuStyle: 'minimal' }))}
                    className={getPositionButtonClass(localSettings.contextMenuStyle, 'minimal')}
                    data-testid="context-style-minimal"
                  >
                    Minimal
                  </button>
                  <button
                    onClick={() => setLocalSettings(prev => ({ ...prev, contextMenuStyle: 'rounded' }))}
                    className={getPositionButtonClass(localSettings.contextMenuStyle, 'rounded')}
                    data-testid="context-style-rounded"
                  >
                    Rounded
                  </button>
                </div>
              </div>
              <div>
                <span className="text-white/80 text-sm block mb-2">Background</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setLocalSettings(prev => ({ ...prev, contextMenuBackground: 'default' }))}
                    className={getPositionButtonClass(localSettings.contextMenuBackground, 'default')}
                    data-testid="context-bg-default"
                  >
                    Default
                  </button>
                  <button
                    onClick={() => setLocalSettings(prev => ({ ...prev, contextMenuBackground: 'transparent' }))}
                    className={getPositionButtonClass(localSettings.contextMenuBackground, 'transparent')}
                    data-testid="context-bg-transparent"
                  >
                    Transparent
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Animation Settings */}
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
            <h4 className="font-semibold text-white mb-4 flex items-center">
              <Sparkles className="text-primary mr-2 h-5 w-5" />
              Animation Speed
            </h4>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-white/60">Slow</span>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.1"
                value={localSettings.animationSpeed}
                onChange={(e) => setLocalSettings(prev => ({ ...prev, animationSpeed: parseFloat(e.target.value) }))}
                className="flex-1 h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                data-testid="animation-speed-slider"
              />
              <span className="text-sm text-white/60">Fast</span>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 mt-8">
          <button
            onClick={handleReset}
            className="bg-white/10 hover:bg-white/20 text-white border border-white/20 py-2 px-6 rounded-xl transition-all duration-300 font-medium"
            data-testid="settings-reset"
          >
            Reset
          </button>
          <button
            onClick={handleSave}
            className="bg-primary text-primary-foreground py-2 px-6 rounded-xl hover:bg-primary/90 transition-all duration-300 font-medium"
            data-testid="settings-save"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
