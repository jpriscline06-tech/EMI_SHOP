'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XMarkIcon } from '@heroicons/react/24/outline';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

interface ToastContextType {
  toast: (message: string, type?: ToastType, duration?: number) => void;
  success: (message: string) => void;
  error: (message: string) => void;
  warning: (message: string) => void;
  info: (message: string) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

const ICONS: Record<ToastType, { icon: typeof CheckCircleIcon; color: string; bg: string }> = {
  success: { icon: CheckCircleIcon, color: 'text-primary', bg: 'bg-primary' },
  error: { icon: XCircleIcon, color: 'text-white', bg: 'bg-danger' },
  warning: { icon: ExclamationTriangleIcon, color: 'text-heading', bg: 'bg-accent' },
  info: { icon: InformationCircleIcon, color: 'text-primary', bg: 'bg-primary' },
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((message: string, type: ToastType = 'success', duration: number = 3000) => {
    const id = Date.now().toString() + Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, type, message, duration }]);

    if (duration > 0) {
      setTimeout(() => removeToast(id), duration);
    }
  }, [removeToast]);

  const toast = useCallback((message: string, type: ToastType = 'success', duration?: number) => {
    addToast(message, type, duration);
  }, [addToast]);

  const success = useCallback((message: string) => addToast(message, 'success'), [addToast]);
  const error = useCallback((message: string) => addToast(message, 'error', 4000), [addToast]);
  const warning = useCallback((message: string) => addToast(message, 'warning', 3500), [addToast]);
  const info = useCallback((message: string) => addToast(message, 'info'), [addToast]);

  return (
    <ToastContext.Provider value={{ toast, success, error, warning, info }}>
      {children}

      {/* Conteneur de toasts */}
      <div >
        {toasts.map((t) => {
          const config = ICONS[t.type];
          const Icon = config.icon;
          return (
            <div
              key={t.id}
              className={`pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-card shadow-soft text-sm text-white animate-slideIn ${config.bg}`}
              role="alert"
            >
              <Icon className={`h-4 w-4 flex-shrink-0 mt-0.5 ${t.type === 'warning' ? 'text-heading' : 'text-white/90'}`} />
              <p >{t.message}</p>
              <button
                onClick={() => removeToast(t.id)}
                
                aria-label="Fermer"
              >
                <XMarkIcon  className={t.type === 'warning' ? 'text-heading/60' : 'text-white/70'} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast doit être utilisé dans un ToastProvider');
  }
  return context;
}
