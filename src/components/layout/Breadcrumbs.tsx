import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface BreadcrumbItem { label: string; href?: string; }
interface BreadcrumbsProps { items: BreadcrumbItem[]; className?: string; }

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav aria-label="ניווט נתיב" className={cn('flex items-center flex-wrap gap-1 text-sm', className)}>
      <Link href="/" className="text-[var(--color-graphite-light)] hover:text-[var(--color-red)] transition-colors">דף הבית</Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1">
          <ChevronLeft size={14} className="text-[var(--color-graphite-light)]" />
          {item.href && i < items.length - 1
            ? <Link href={item.href} className="text-[var(--color-graphite-light)] hover:text-[var(--color-red)] transition-colors">{item.label}</Link>
            : <span className="text-[var(--color-graphite)] font-semibold">{item.label}</span>
          }
        </span>
      ))}
    </nav>
  );
}
