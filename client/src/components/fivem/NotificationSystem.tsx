import { useState, useEffect } from 'react';
import { X, CheckCircle, XCircle, Info, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFiveMEvents } from '@/hooks/use-fivem-events';
import type { NotificationOptions, UISettings } from '@/types/fivem';

interface Notification extends NotificationOptions {
  id: string;
  timestamp: number;
  isVisible: boolean;
  isExpanded: boolean;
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
        isVisible: false,
        isExpanded: false,
      };

      setNotifications(prev => [notification, ...prev].slice(0, 5));

      // Show animation after a brief delay
      setTimeout(() => {
        setNotifications(prev => 
          prev.map(n => n.id === notification.id ? { ...n, isVisible: true } : n)
        );
      }, 50);

      // Auto remove after 5 seconds
      setTimeout(() => {
        setNotifications(prev => 
          prev.map(n => n.id === notification.id ? { ...n, isVisible: false } : n)
        );
        
        setTimeout(() => {
          setNotifications(prev => prev.filter(n => n.id !== notification.id));
        }, 400);
      }, 5000);
    });

    return cleanup;
  }, [onNotify]);

  const removeNotification = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, isVisible: false } : n)
    );
    
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 400);
  };

  const toggleExpanded = (id: string, expanded: boolean) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, isExpanded: expanded } : n)
    );
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-white" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-white" />;
      case 'info':
        return <Info className="h-4 w-4 text-white" />;
      default:
        return <Bell className="h-4 w-4 text-white" />;
    }
  };

  const formatNotificationTime = (timestamp: number) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = now.getTime() - time.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'now';
    if (minutes < 60) return `${minutes}m ago`;
    return time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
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
      case 'center-right':
        return 'top-1/2 right-6 transform -translate-y-1/2';
      case 'center-left':
        return 'top-1/2 left-6 transform -translate-y-1/2';
      case 'center':
        return 'top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2';
      default:
        return 'top-6 right-6';
    }
  };

  return (
    <div 
      className={cn(
        'fixed z-[99999] space-y-3 max-w-sm',
        getPositionClass(settings.notificationPosition)
      )}
      data-testid="notification-container"
    >
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={cn(
            'relative w-72 max-w-sm transition-all duration-300 ease-out',
            notification.isVisible ? 'animate-oneui-slide-up' : 'animate-oneui-slide-down'
          )}
          data-testid={`notification-${notification.id}`}
        >
          <div
            className="relative bg-black/70 backdrop-blur-lg border border-white/10 rounded-3xl p-3 shadow-lg"
            onMouseEnter={() => toggleExpanded(notification.id, true)}
            onMouseLeave={() => toggleExpanded(notification.id, false)}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center">
                  {getIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm text-white" data-testid={`notification-title-${notification.id}`}>
                    {notification.title}
                  </h4>
                  <p className="text-[10px] opacity-60 text-white" data-testid={`notification-time-${notification.id}`}>
                    {formatNotificationTime(notification.timestamp)}
                  </p>
                </div>
              </div>
              {/* Progress circle based on type */}
              <div className="w-5 h-5 rounded-full flex items-center justify-center">
                <div className={cn(
                  "w-3 h-3 rounded-full",
                  notification.type === 'success' ? 'bg-green-500' :
                  notification.type === 'error' ? 'bg-red-500' :
                  notification.type === 'info' ? 'bg-blue-500' : 'bg-gray-500'
                )} />
              </div>
            </div>

            {/* Message */}
            <p className="text-xs leading-snug text-white/90 mb-2" data-testid={`notification-text-${notification.id}`}>
              {notification.text}
            </p>

            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10 overflow-hidden rounded-b-3xl">
              <div 
                className="h-full bg-white/40 transition-all duration-300 ease-out"
                style={{ width: notification.isExpanded ? '100%' : '0%' }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
