'use client';
import { useToastStore } from '@/store/toast';
import { ToastContainer } from '@/components/ui/Toast';

export function ToastProvider() {
  const { toasts, removeToast } = useToastStore();
  return <ToastContainer toasts={toasts} onClose={removeToast} />;
}
