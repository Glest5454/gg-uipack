import type { 
  NotificationOptions, 
  ContextMenuOptions, 
  TextUIOptions, 
  ThreeDTextUIOptions,
  ProgressOptions, 
  AlertOptions 
} from '@/types/fivem';

class FiveMEventSystem {
  private callbacks: Map<string, Function> = new Map();

  // Initialize FiveM event listeners
  init() {
    if (typeof window !== 'undefined') {
      window.addEventListener('message', this.handleMessage.bind(this));
      
      // Register FiveM exports (simulated for development)
      if (!(window as any).exports) {
        (window as any).exports = {};
      }
      
      (window as any).exports['gg-uipack'] = {
        Notify: this.notify.bind(this),
        Context: this.context.bind(this),
        TextUI: this.textUI.bind(this),
        HideTextUI: this.hideTextUI.bind(this),
        ThreeDTextUI: this.threeDTextUI.bind(this),
        HideThreeDTextUI: this.hideThreeDTextUI.bind(this),
        Progress: this.progress.bind(this),
        Alert: this.alert.bind(this),
      };
    }
  }

  private handleMessage(event: MessageEvent) {
    const { type, data, callback } = event.data;
    
    switch (type) {
      case 'gg-uipack:Notify':
        this.notify(data.title, data.text, data.type, data.color);
        break;
      case 'gg-uipack:Context':
        this.context(data.options, callback ? this.createCallback(callback) : undefined);
        break;
      case 'gg-uipack:TextUI':
        this.textUI(data.text, data.position);
        break;
      case 'gg-uipack:HideTextUI':
        this.hideTextUI();
        break;
      case 'gg-uipack:ThreeDTextUI':
        this.threeDTextUI(data);
        break;
      case 'gg-uipack:HideThreeDTextUI':
        this.hideThreeDTextUI();
        break;
      case 'gg-uipack:Progress':
        this.progress(data.label, data.duration, data.color);
        break;
      case 'gg-uipack:Alert':
        this.alert(data.title, data.message, data.buttons, callback ? this.createCallback(callback) : undefined);
        break;
    }
  }

  private createCallback(callbackId: string) {
    return (result: any) => {
      this.postMessage('callback', { callbackId, result });
    };
  }

  private postMessage(type: string, data: any) {
    if (typeof window !== 'undefined' && (window as any).invokeNative) {
      (window as any).invokeNative('sendNUIMessage', JSON.stringify({ type, data }));
    }
  }

  // Public API methods
  notify(title: string, text: string, type: 'success' | 'error' | 'info', color?: string) {
    const event = new CustomEvent('fivem:notify', {
      detail: { title, text, type, color }
    });
    window.dispatchEvent(event);
  }

  context(options: ContextMenuOptions, callback?: (index: number) => void) {
    const event = new CustomEvent('fivem:context', {
      detail: { options, callback }
    });
    window.dispatchEvent(event);
  }

  textUI(text: string, position?: string) {
    const event = new CustomEvent('fivem:textui', {
      detail: { text, position }
    });
    window.dispatchEvent(event);
  }

  hideTextUI() {
    const event = new CustomEvent('fivem:textui:hide');
    window.dispatchEvent(event);
  }

  threeDTextUI(data: ThreeDTextUIOptions) {
    const event = new CustomEvent('fivem:3dtextui', {
      detail: data
    });
    window.dispatchEvent(event);
  }

  hideThreeDTextUI() {
    const event = new CustomEvent('fivem:3dtextui:hide');
    window.dispatchEvent(event);
  }

  progress(label: string, duration: number, color?: string) {
    const event = new CustomEvent('fivem:progress', {
      detail: { label, duration, color }
    });
    window.dispatchEvent(event);
  }

  alert(title: string, message: string, buttons: string[], callback?: (result: number) => void) {
    const event = new CustomEvent('fivem:alert', {
      detail: { title, message, buttons, callback }
    });
    window.dispatchEvent(event);
  }
}

export const fiveMEvents = new FiveMEventSystem();
