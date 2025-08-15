import { useEffect, useRef } from 'react';
import type { 
  NotificationOptions, 
  ContextMenuOptions, 
  TextUIOptions, 
  ThreeDTextUIOptions,
  ProgressOptions, 
  AlertOptions 
} from '@/types/fivem';

export function useFiveMEvents() {
  const listenersRef = useRef<Map<string, Set<Function>>>(new Map());

  const addEventListener = (event: string, callback: Function) => {
    if (!listenersRef.current.has(event)) {
      listenersRef.current.set(event, new Set());
    }
    listenersRef.current.get(event)!.add(callback);

    const handler = (e: CustomEvent) => callback(e.detail);
    window.addEventListener(event, handler as EventListener);

    return () => {
      window.removeEventListener(event, handler as EventListener);
      listenersRef.current.get(event)?.delete(callback);
    };
  };

  useEffect(() => {
    return () => {
      // Clean up all listeners on unmount
      listenersRef.current.clear();
    };
  }, []);

  return {
    addEventListener,
    onNotify: (callback: (data: NotificationOptions) => void) => 
      addEventListener('fivem:notify', callback),
    onContext: (callback: (data: { options: ContextMenuOptions; callback?: Function }) => void) => 
      addEventListener('fivem:context', callback),
    onTextUI: (callback: (data: TextUIOptions) => void) => 
      addEventListener('fivem:textui', callback),
    onTextUIHide: (callback: () => void) => 
      addEventListener('fivem:textui:hide', callback),
    onThreeDTextUI: (callback: (data: ThreeDTextUIOptions) => void) => 
      addEventListener('fivem:3dtextui', callback),
    onThreeDTextUIHide: (callback: () => void) => 
      addEventListener('fivem:3dtextui:hide', callback),
    onProgress: (callback: (data: ProgressOptions) => void) => 
      addEventListener('fivem:progress', callback),
    onAlert: (callback: (data: { title: string; message: string; buttons: string[]; callback?: Function }) => void) => 
      addEventListener('fivem:alert', callback),
  };
}
