import { useState, useEffect, useRef } from 'react';
import { Car, User, Package, Settings as SettingsIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFiveMEvents } from '@/hooks/use-fivem-events';
import type { ContextMenuOptions, ContextMenuItem } from '@/types/fivem';

interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  items: ContextMenuItem[];
  callback?: Function;
}

export function ContextMenu() {
  const [menu, setMenu] = useState<ContextMenuState>({
    visible: false,
    x: 0,
    y: 0,
    items: [],
  });
  const menuRef = useRef<HTMLDivElement>(null);
  const { onContext } = useFiveMEvents();

  useEffect(() => {
    const cleanup = onContext((data) => {
      const { options, callback } = data;
      setMenu({
        visible: true,
        x: 0,
        y: 0,
        items: options.items,
        callback,
      });
    });

    return cleanup;
  }, [onContext]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenu(prev => ({ ...prev, visible: false }));
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenu(prev => ({ ...prev, visible: false }));
      }
    };

    if (menu.visible) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menu.visible]);

  const handleItemClick = (item: ContextMenuItem, index: number) => {
    if (menu.callback) {
      menu.callback(index);
    }
    setMenu(prev => ({ ...prev, visible: false }));
  };

  const getIcon = (iconName?: string) => {
    switch (iconName) {
      case 'fas fa-car':
        return <Car className="h-4 w-4 text-primary" />;
      case 'fas fa-user':
        return <User className="h-4 w-4 text-primary" />;
      case 'fas fa-box':
        return <Package className="h-4 w-4 text-primary" />;
      case 'fas fa-cogs':
        return <SettingsIcon className="h-4 w-4 text-primary" />;
      default:
        return <div className="h-4 w-4 rounded-full bg-primary" />;
    }
  };

  if (!menu.visible) return null;

  return (
    <div
      ref={menuRef}
      className="fixed z-50 bg-card rounded-2xl shadow-oneui min-w-48 py-2 glass-effect animate-scale-in"
      style={{
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
      }}
      data-testid="context-menu"
    >
      <div className="py-1">
        {menu.items.map((item, index) => (
          <div
            key={index}
            onClick={() => handleItemClick(item, index)}
            className="flex items-center px-4 py-3 hover:bg-accent cursor-pointer transition-all duration-200 hover:scale-105"
            data-testid={`context-item-${index}`}
          >
            {getIcon(item.icon)}
            <span className="text-card-foreground ml-3">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
