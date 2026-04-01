'use client';
import { cn } from '@/lib/utils/cn';
import { type InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const inputId = id || label?.replace(/\s+/g, '-').toLowerCase();
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-semibold text-[var(--color-graphite)]">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full px-4 py-2.5 rounded-lg border bg-white text-[var(--color-graphite)] placeholder:text-[var(--color-graphite-light)] transition-colors duration-150',
            'focus:outline-none focus:ring-2 focus:ring-[var(--color-orange)] focus:border-transparent',
            error ? 'border-[var(--color-red)]' : 'border-[var(--color-border)]',
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-[var(--color-red)]">{error}</p>}
        {hint && !error && <p className="text-xs text-[var(--color-graphite-light)]">{hint}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';
