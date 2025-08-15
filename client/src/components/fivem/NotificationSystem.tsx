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
  duration: number;
  startTime: number;
}

interface NotificationSystemProps {
  settings: UISettings;
}

export function NotificationSystem({ settings }: NotificationSystemProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [currentTime, setCurrentTime] = useState(Date.now());
  const { onNotify } = useFiveMEvents();

  // Update current time for progress calculation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 100);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const cleanup = onNotify((data: NotificationOptions) => {
      const duration = 5000; // 5 seconds
      const notification: Notification = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        isVisible: false,
        isExpanded: false,
        duration,
        startTime: Date.now(),
      };

      setNotifications(prev => [notification, ...prev].slice(0, 5));

      // Show animation after a brief delay
      setTimeout(() => {
        setNotifications(prev => 
          prev.map(n => n.id === notification.id ? { ...n, isVisible: true } : n)
        );
      }, 50);

      // Auto remove after duration
      setTimeout(() => {
        setNotifications(prev => 
          prev.map(n => n.id === notification.id ? { ...n, isVisible: false } : n)
        );
        
        setTimeout(() => {
          setNotifications(prev => prev.filter(n => n.id !== notification.id));
        }, 400);
      }, duration);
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
    const baseClass = "h-4 w-4 drop-shadow-lg";
    switch (type) {
      case 'success':
        return <CheckCircle className={`${baseClass} text-green-400 drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]`} />;
      case 'error':
        return <XCircle className={`${baseClass} text-red-400 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]`} />;
      case 'info':
        return <Info className={`${baseClass} text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]`} />;
      default:
        return <Bell className={`${baseClass} text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]`} />;
    }
  };

  const getProgressColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'from-green-500 to-green-400';
      case 'error':
        return 'from-red-500 to-red-400';
      case 'info':
        return 'from-blue-500 to-blue-400';
      default:
        return 'from-gray-500 to-gray-400';
    }
  };

  const getGradientBg = (type: string) => {
    if (!settings.notificationGradientBg) return '';
    switch (type) {
      case 'success':
        return 'bg-gradient-to-r from-green-900/20 to-black/70';
      case 'error':
        return 'bg-gradient-to-r from-red-900/20 to-black/70';
      case 'info':
        return 'bg-gradient-to-r from-blue-900/20 to-black/70';
      default:
        return 'bg-black/70';
    }
  };

  const calculateProgress = (notification: Notification) => {
    const elapsed = currentTime - notification.startTime;
    const progress = Math.min(elapsed / notification.duration, 1);
    return progress * 100;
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
            className={cn(
              "relative backdrop-blur-lg border border-white/10 rounded-3xl p-3 shadow-lg",
              getGradientBg(notification.type) || "bg-black/70"
            )}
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
              {/* Progress circle based on time */}
              <div className="relative w-6 h-6">
                <svg className="w-6 h-6 -rotate-90" viewBox="0 0 24 24">
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="2"
                    fill="none"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="url(#gradient)"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 10}`}
                    strokeDashoffset={`${2 * Math.PI * 10 * (1 - calculateProgress(notification) / 100)}`}
                    className="transition-all duration-100"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" className={cn(
                        notification.type === 'success' ? 'stop-color-green-500' :
                        notification.type === 'error' ? 'stop-color-red-500' :
                        notification.type === 'info' ? 'stop-color-blue-500' : 'stop-color-gray-500'
                      )} />
                      <stop offset="100%" className={cn(
                        notification.type === 'success' ? 'stop-color-green-400' :
                        notification.type === 'error' ? 'stop-color-red-400' :
                        notification.type === 'info' ? 'stop-color-blue-400' : 'stop-color-gray-400'
                      )} />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    notification.type === 'success' ? 'bg-green-500' :
                    notification.type === 'error' ? 'bg-red-500' :
                    notification.type === 'info' ? 'bg-blue-500' : 'bg-gray-500'
                  )} />
                </div>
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
