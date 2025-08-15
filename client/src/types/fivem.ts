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
  position?: 'top-center' | 'center' | 'bottom-center' | 'center-right' | 'center-left';
  color?: string;
}

export interface ThreeDTextUIOptions {
  text: string;
  key: string;
  position?: 'top-center' | 'center' | 'bottom-center' | 'center-right' | 'center-left';
  color?: string;
  style?: 'default' | 'minimal' | 'modern' | 'gaming' | 'circular';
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
  notificationPosition: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'center-right' | 'center-left' | 'center';
  textUIPosition: 'top-center' | 'center' | 'bottom-center' | 'center-right' | 'center-left';
  animationSpeed: number;
  notificationGradientBg: boolean;
  progressBarStyle: 'horizontal' | 'circular';
  textUIBackground: 'transparent' | 'semi-transparent';
  textUIStyle: 'default' | 'minimal' | 'modern' | 'gaming' | 'circular';
  contextMenuStyle: 'default' | 'minimal' | 'rounded';
  contextMenuBackground: 'default' | 'transparent';
}

export interface FiveMEventData {
  type: string;
  data: any;
  callback?: string;
}
