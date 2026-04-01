import { cn } from '@/lib/utils/cn';
import { type HTMLAttributes } from 'react';

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export function Container({ className, size = 'xl', ...props }: ContainerProps) {
  const maxWidths = {
    sm: 'max-w-2xl',
    md: 'max-w-4xl',
    lg: 'max-w-5xl',
    xl: 'max-w-7xl',
    full: 'max-w-full',
  };
  return (
    <div className={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', maxWidths[size], className)} {...props} />
  );
}
