export interface NotificationOptions {
  title: string;
  text: string;
  type: 'success' | 'error' | 'info';
  color?: string;
}

export interface ContextMenuItem {
  label: string;
  icon?: string;
  action?: string;
}

export interface ContextMenuOptions {
  items: ContextMenuItem[];
  position?: 'mouse' | 'center' | 'top-right' | 'bottom-left';
}

export interface TextUIOptions {
  text: string;
  position?: 'top-center' | 'center' | 'bottom-center';
  color?: string;
}

export interface ProgressOptions {
  label: string;
  duration: number;
  color?: 'primary' | 'success' | 'warning' | 'error' | 'info';
}

export interface AlertButton {
  label: string;
  style?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
}

export interface AlertOptions {
  title: string;
  message: string;
  buttons: AlertButton[];
  icon?: string;
}

export interface UISettings {
  notificationPosition: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  textUIPosition: 'top-center' | 'center' | 'bottom-center';
  animationSpeed: number;
}

export interface FiveMEventData {
  type: string;
  data: any;
  callback?: string;
}
