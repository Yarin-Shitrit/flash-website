'use client';
import { useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
  message: string;
  type?: ToastType;
  duration?: number;
  onClose: () => void;
}

export function Toast({ message, type = 'info', duration = 3000, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icons = {
    success: <CheckCircle size={18} />,
    error: <XCircle size={18} />,
    warning: <AlertCircle size={18} />,
    info: <AlertCircle size={18} />,
  };
  const styles = {
    success: 'bg-[var(--color-success-bg)] text-[var(--color-success)] border-[var(--color-success)]',
    error: 'bg-[var(--color-error-bg)] text-[var(--color-error)] border-[var(--color-red)]',
    warning: 'bg-[var(--color-warning-bg)] text-[var(--color-warning)] border-[var(--color-orange)]',
    info: 'bg-[var(--color-cream-dark)] text-[var(--color-graphite)] border-[var(--color-border)]',
  };

  return (
    <div className={cn('flex items-center gap-3 px-4 py-3 rounded-lg border shadow-md text-sm font-medium animate-fade-in', styles[type])}>
      {icons[type]}
      <span>{message}</span>
      <button onClick={onClose} className="mr-auto p-0.5 opacity-70 hover:opacity-100">
        <X size={14} />
      </button>
    </div>
  );
}

// Toast container — place in layout
export function ToastContainer({ toasts, onClose }: { toasts: Array<{ id: string; message: string; type: ToastType }>; onClose: (id: string) => void }) {
  return (
    <div className="fixed bottom-4 left-4 z-[100] flex flex-col gap-2 min-w-64">
      {toasts.map((t) => (
        <Toast key={t.id} message={t.message} type={t.type} onClose={() => onClose(t.id)} />
      ))}
    </div>
  );
}
