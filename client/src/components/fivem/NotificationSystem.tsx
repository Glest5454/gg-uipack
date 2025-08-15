import { useState, useEffect } from 'react';
import { X, CheckCircle, XCircle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFiveMEvents } from '@/hooks/use-fivem-events';
import type { NotificationOptions, UISettings } from '@/types/fivem';

interface Notification extends NotificationOptions {
  id: string;
  timestamp: number;
}

interface NotificationSystemProps {
  settings: UISettings;
}

export function NotificationSystem({ settings }: NotificationSystemProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const { onNotify } = useFiveMEvents();

  useEffect(() => {
    const cleanup = onNotify((data: NotificationOptions) => {
      const notification: Notification = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
      };

      setNotifications(prev => [notification, ...prev].slice(0, 5));

      // Auto remove after 5 seconds
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== notification.id));
      }, 5000);
    });

    return cleanup;
  }, [onNotify]);

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-success" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-destructive" />;
      default:
        return <Info className="h-5 w-5 text-info" />;
    }
  };

  const getPositionClass = (position: string) => {
    switch (position) {
      case 'top-right':
        return 'top-6 right-6';
      case 'top-left':
        return 'top-6 left-6';
      case 'bottom-right':
        return 'bottom-6 right-6';
      case 'bottom-left':
        return 'bottom-6 left-6';
      default:
        return 'top-6 right-6';
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'border-l-success';
      case 'error':
        return 'border-l-destructive';
      case 'info':
        return 'border-l-info';
      default:
        return 'border-l-primary';
    }
  };

  return (
    <div 
      className={cn(
        'fixed z-50 space-y-3 max-w-sm',
        getPositionClass(settings.notificationPosition)
      )}
      data-testid="notification-container"
    >
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={cn(
            'bg-card rounded-2xl shadow-oneui p-4 border-l-4 animate-slide-in-right',
            getBorderColor(notification.type)
          )}
          data-testid={`notification-${notification.id}`}
        >
          <div className="flex items-start">
            <div className="flex-shrink-0">
              {getIcon(notification.type)}
            </div>
            <div className="ml-3 flex-1">
              <h4 className="font-semibold text-card-foreground text-sm" data-testid={`notification-title-${notification.id}`}>
                {notification.title}
              </h4>
              <p className="text-muted-foreground text-sm mt-1" data-testid={`notification-text-${notification.id}`}>
                {notification.text}
              </p>
            </div>
            <button
              onClick={() => removeNotification(notification.id)}
              className="ml-3 text-muted-foreground hover:text-foreground transition-colors"
              data-testid={`notification-close-${notification.id}`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
