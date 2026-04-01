import { type ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 text-center', className)}>
      {icon && <div className="text-5xl mb-4 opacity-50">{icon}</div>}
      <h3 className="text-xl font-bold text-[var(--color-ink)] mb-2">{title}</h3>
      {description && <p className="text-[var(--color-graphite-light)] max-w-sm mb-6">{description}</p>}
      {action}
    </div>
  );
}
