import { cn } from '@/lib/utils/cn';
import { type HTMLAttributes } from 'react';

type BadgeVariant = 'default' | 'sale' | 'new' | 'success' | 'warning' | 'error' | 'outline';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  stamp?: boolean;
}

export function Badge({ className, variant = 'default', stamp = false, ...props }: BadgeProps) {
  const variants: Record<BadgeVariant, string> = {
    default: 'bg-[var(--color-cream-dark)] text-[var(--color-graphite)]',
    sale: 'bg-[var(--color-red)] text-white',
    new: 'bg-[var(--color-orange)] text-white',
    success: 'bg-[var(--color-success-bg)] text-[var(--color-success)]',
    warning: 'bg-[var(--color-warning-bg)] text-[var(--color-warning)]',
    error: 'bg-[var(--color-error-bg)] text-[var(--color-error)]',
    outline: 'border-2 border-current bg-transparent',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold',
        variants[variant],
        stamp && 'rotate-[-2deg] shadow-[1px_1px_0_currentColor]',
        className
      )}
      {...props}
    />
  );
}
