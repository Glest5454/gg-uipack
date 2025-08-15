import { useState, useEffect } from 'react';
import { 
  Bell, 
  Menu, 
  Type, 
  BarChart3, 
  AlertTriangle, 
  Settings as SettingsIcon,
  Code,
  Sparkles
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { NotificationSystem } from '@/components/fivem/NotificationSystem';
import { ContextMenu } from '@/components/fivem/ContextMenu';
import { TextUI } from '@/components/fivem/TextUI';
import { ThreeDTextUI } from '@/components/fivem/3DTextUI';
import { ProgressBar } from '@/components/fivem/ProgressBar';
import { AlertDialog } from '@/components/fivem/AlertDialog';
import { SettingsDialog } from '@/components/fivem/SettingsDialog';
import { fiveMEvents } from '@/lib/fivem-events';
import type { UISettings } from '@/types/fivem';

export default function UIPackPage() {
  const [settings, setSettings] = useState<UISettings>({
    notificationPosition: 'top-right',
    textUIPosition: 'bottom-center',
    animationSpeed: 0.3,
    notificationGradientBg: false,
    progressBarStyle: 'horizontal',
    textUIBackground: 'semi-transparent',
    textUIStyle: 'default',
    contextMenuStyle: 'default',
    contextMenuBackground: 'default',
  });
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    // Initialize FiveM events
    fiveMEvents.init();

    // Load settings from localStorage
    const savedSettings = localStorage.getItem('fivem-uipack-settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const handleSettingsChange = (newSettings: UISettings) => {
    setSettings(newSettings);
    localStorage.setItem('fivem-uipack-settings', JSON.stringify(newSettings));
  };

  const showNotification = (type: 'success' | 'error' | 'info') => {
    const configs = {
      success: { title: 'Success!', text: 'Operation completed successfully.' },
      error: { title: 'Error!', text: 'Something went wrong.' },
      info: { title: 'Information', text: 'Here is some information for you.' },
    };
    
    fiveMEvents.notify(configs[type].title, configs[type].text, type);
  };

  const showContextMenu = () => {
    fiveMEvents.context({
      items: [
        { label: 'Vehicle Options', icon: 'fas fa-car' },
        { label: 'Player Actions', icon: 'fas fa-user' },
        { label: 'Inventory', icon: 'fas fa-box' },
        { label: 'Settings', icon: 'fas fa-cogs' },
      ]
    }, (index: number) => {
      showNotification('info');
    });
  };

  const showTextUIDemo = () => {
    fiveMEvents.textUI('Press E to interact with this object');
  };

  const hideTextUIDemo = () => {
    fiveMEvents.hideTextUI();
  };

  const showProgressDemo = (color: string = 'primary') => {
    fiveMEvents.progress('Processing...', 3000, color);
  };

  const showAlertDemo = (type: 'confirm' | 'info') => {
    if (type === 'confirm') {
      fiveMEvents.alert(
        'Confirm Action',
        'Are you sure you want to proceed?',
        ['Cancel', 'Confirm'],
        (result: number) => {
          showNotification(result === 1 ? 'success' : 'info');
        }
      );
    } else {
      fiveMEvents.alert(
        'Information',
        'This is an informational message.',
        ['Got it'],
        () => {}
      );
    }
  };

  const show3DTextUIDemo = () => {
    // Simulate 3D TextUI interaction for web testing
    // In FiveM, this would be triggered by proximity to 3D coordinates
    fiveMEvents.threeDTextUI({
      text: 'Press E to interact with this object',
      key: 'E',
      position: 'bottom-center',
      color: '#00ff00',
      style: 'gaming'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6 py-8 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-12">
          <Card className="shadow-oneui">
            <CardContent className="p-8">
              <h1 className="text-4xl font-bold text-foreground mb-4" data-testid="main-title">
                FiveM UI Pack
              </h1>
              <p className="text-lg text-muted-foreground mb-6" data-testid="main-subtitle">
                One UI 7 Style Components - Interactive Demo
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full">
                  React + TailwindCSS
                </span>
                <span className="bg-success/10 text-success px-3 py-1 rounded-full">
                  One UI 7 Design
                </span>
                <span className="bg-info/10 text-info px-3 py-1 rounded-full">
                  FiveM Compatible
                </span>
              </div>
            </CardContent>
          </Card>
        </header>

        {/* Controls Panel */}
        <Card className="shadow-oneui mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold text-foreground mb-6 flex items-center">
              <SettingsIcon className="text-primary mr-3 h-6 w-6" />
              Component Testing Panel
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Notifications */}
              <Card className="bg-surface">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-surface-foreground mb-3 flex items-center">
                    <Bell className="text-primary mr-2 h-5 w-5" />
                    Notifications
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => showNotification('success')}
                      className="w-full bg-success text-success-foreground py-2 px-4 rounded-xl hover:bg-success/90 transition-all duration-300 hover:scale-105"
                      data-testid="button-notification-success"
                    >
                      Success Notification
                    </button>
                    <button
                      onClick={() => showNotification('error')}
                      className="w-full bg-destructive text-destructive-foreground py-2 px-4 rounded-xl hover:bg-destructive/90 transition-all duration-300 hover:scale-105"
                      data-testid="button-notification-error"
                    >
                      Error Notification
                    </button>
                    <button
                      onClick={() => showNotification('info')}
                      className="w-full bg-info text-info-foreground py-2 px-4 rounded-xl hover:bg-info/90 transition-all duration-300 hover:scale-105"
                      data-testid="button-notification-info"
                    >
                      Info Notification
                    </button>
                  </div>
                </CardContent>
              </Card>

              {/* Context Menu */}
              <Card className="bg-surface">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-surface-foreground mb-3 flex items-center">
                    <Menu className="text-primary mr-2 h-5 w-5" />
                    Context Menu
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={showContextMenu}
                      className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-xl hover:bg-primary/90 transition-all duration-300 hover:scale-105"
                      data-testid="button-context-menu"
                    >
                      Show Context Menu
                    </button>
                  </div>
                </CardContent>
              </Card>

              {/* Text UI */}
              <Card className="bg-surface">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-surface-foreground mb-3 flex items-center">
                    <Type className="text-primary mr-2 h-5 w-5" />
                    Text UI
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={showTextUIDemo}
                      className="w-full bg-warning text-warning-foreground py-2 px-4 rounded-xl hover:bg-warning/90 transition-all duration-300 hover:scale-105"
                      data-testid="button-text-ui-show"
                    >
                      Show Text UI
                    </button>
                    <button
                      onClick={hideTextUIDemo}
                      className="w-full bg-muted text-muted-foreground py-2 px-4 rounded-xl hover:bg-muted/80 transition-all duration-300 hover:scale-105"
                      data-testid="button-text-ui-hide"
                    >
                      Hide Text UI
                    </button>
                  </div>
                </CardContent>
              </Card>

              {/* Progress Bar */}
              <Card className="bg-surface">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-surface-foreground mb-3 flex items-center">
                    <BarChart3 className="text-primary mr-2 h-5 w-5" />
                    Progress Bar
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => showProgressDemo('primary')}
                      className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-xl hover:bg-primary/90 transition-all duration-300 hover:scale-105"
                      data-testid="button-progress-primary"
                    >
                      Primary Progress
                    </button>
                    <button
                      onClick={() => showProgressDemo('success')}
                      className="w-full bg-success text-success-foreground py-2 px-4 rounded-xl hover:bg-success/90 transition-all duration-300 hover:scale-105"
                      data-testid="button-progress-success"
                    >
                      Success Progress
                    </button>
                  </div>
                </CardContent>
              </Card>

              {/* Alert Dialog */}
              <Card className="bg-surface">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-surface-foreground mb-3 flex items-center">
                    <AlertTriangle className="text-primary mr-2 h-5 w-5" />
                    Alert Dialog
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => showAlertDemo('confirm')}
                      className="w-full bg-warning text-warning-foreground py-2 px-4 rounded-xl hover:bg-warning/90 transition-all duration-300 hover:scale-105"
                      data-testid="button-alert-confirm"
                    >
                      Confirmation Dialog
                    </button>
                    <button
                      onClick={() => showAlertDemo('info')}
                      className="w-full bg-info text-info-foreground py-2 px-4 rounded-xl hover:bg-info/90 transition-all duration-300 hover:scale-105"
                      data-testid="button-alert-info"
                    >
                      Info Dialog
                    </button>
                  </div>
                </CardContent>
              </Card>

              {/* Settings */}
              <Card className="bg-surface">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-surface-foreground mb-3 flex items-center">
                    <Sparkles className="text-primary mr-2 h-5 w-5" />
                    Settings
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setShowSettings(true)}
                      className="w-full bg-secondary text-secondary-foreground py-2 px-4 rounded-xl hover:bg-secondary/90 transition-all duration-300 hover:scale-105"
                      data-testid="button-settings-open"
                    >
                      Open Settings
                    </button>
                  </div>
                </CardContent>
              </Card>

              {/* 3d text ui */}
              <Card className="bg-surface">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-surface-foreground mb-3 flex items-center">
                    <Sparkles className="text-primary mr-2 h-5 w-5" />
                    3D Text UI
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={show3DTextUIDemo}
                      className="w-full bg-secondary text-secondary-foreground py-2 px-4 rounded-xl hover:bg-secondary/90 transition-all duration-300 hover:scale-105"
                      data-testid="button-3d-text-ui-show"
                    >
                      Show 3D Text UI
                    </button>
                    <button
                      onClick={() => fiveMEvents.hideThreeDTextUI()}
                      className="w-full bg-muted text-muted-foreground py-2 px-4 rounded-xl hover:bg-muted/80 transition-all duration-300 hover:scale-105"
                      data-testid="button-3d-text-ui-hide"
                    >
                      Hide 3D Text UI
                    </button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* API Examples */}
        <Card className="shadow-oneui mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold text-foreground mb-6 flex items-center">
              <Code className="text-primary mr-3 h-6 w-6" />
              FiveM Event Examples
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-surface rounded-2xl p-4">
                <h3 className="font-semibold text-surface-foreground mb-3">Client Events</h3>
                <pre className="text-sm bg-gray-800 text-green-400 p-3 rounded-xl overflow-x-auto">
                  <code>{`-- Notification
TriggerEvent('gg-uipack:Notify', 'Success!', 'Operation completed', 'success', 'success')

-- Context Menu
TriggerEvent('gg-uipack:Context', {
    {label = 'Option 1', icon = 'fas fa-user'},
    {label = 'Option 2', icon = 'fas fa-car'}
}, function(index) print(index) end)

-- Text UI
TriggerEvent('gg-uipack:TextUI', 'Press E to interact', 'bottom-center')

-- Progress Bar
TriggerEvent('gg-uipack:Progress', 'Loading...', 3000, 'primary')

-- Alert Dialog
TriggerEvent('gg-uipack:Alert', 'Confirm', 'Are you sure?', 
    {'Yes', 'No'}, function(result) print(result) end)`}</code>
                </pre>
              </div>

              <div className="bg-surface rounded-2xl p-4">
                <h3 className="font-semibold text-surface-foreground mb-3">Export Functions</h3>
                <pre className="text-sm bg-gray-800 text-blue-400 p-3 rounded-xl overflow-x-auto">
                  <code>{`-- Notification Export
exports['gg-uipack']:Notify('Title', 'Message', 'info', 'info')

-- Context Menu Export
exports['gg-uipack']:Context(options, callback)

-- Text UI Export
exports['gg-uipack']:TextUI('Text content', 'top-right')

-- Progress Bar Export
exports['gg-uipack']:Progress('Label', 5000, 'success')

-- Alert Dialog Export
exports['gg-uipack']:Alert('Title', 'Message', buttons, callback)`}</code>
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* UI Components */}
      <NotificationSystem settings={settings} />
      <ContextMenu settings={settings} />
      <TextUI settings={settings} />
      <ThreeDTextUI settings={settings} />
      <ProgressBar settings={settings} />
      <AlertDialog />
      <SettingsDialog
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        settings={settings}
        onSettingsChange={handleSettingsChange}
      />
    </div>
  );
}
