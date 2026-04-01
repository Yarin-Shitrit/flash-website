'use client';
import { cn } from '@/lib/utils/cn';
import { type ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, disabled, children, ...props }, ref) => {
    const base = 'inline-flex items-center justify-center font-bold rounded-lg transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-orange)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';
    const variants = {
      primary: 'bg-[var(--color-red)] text-[var(--color-cream)] hover:bg-[var(--color-red-dark)] shadow-[0_2px_4px_rgba(196,30,30,0.3)] active:scale-[0.98]',
      secondary: 'bg-[var(--color-orange)] text-white hover:bg-[var(--color-orange-dark)] shadow-[0_2px_4px_rgba(212,129,42,0.3)] active:scale-[0.98]',
      outline: 'border-2 border-[var(--color-graphite)] text-[var(--color-graphite)] hover:bg-[var(--color-cream-dark)] active:scale-[0.98]',
      ghost: 'text-[var(--color-graphite)] hover:bg-[var(--color-cream-dark)]',
    };
    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-5 py-2.5 text-base',
      lg: 'px-7 py-3.5 text-lg',
    };
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            טוען...
          </span>
        ) : children}
      </button>
    );
  }
);
Button.displayName = 'Button';
