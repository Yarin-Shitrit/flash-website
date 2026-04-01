'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CATEGORIES } from '@/lib/utils/constants';
import { cn } from '@/lib/utils/cn';

export function CategoryNav() {
  const pathname = usePathname();
  const base = 'px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all flex items-center gap-1.5';
  const active = 'bg-[var(--color-red)] text-white border-[var(--color-red)]';
  const inactive = 'border-[var(--color-border)] text-[var(--color-graphite)] hover:border-[var(--color-orange)] hover:text-[var(--color-orange)] bg-white';
  return (
    <nav className="flex flex-wrap gap-2" aria-label="קטגוריות">
      <Link href="/products" className={cn(base, pathname==='/products'?active:inactive)}>כל המוצרים</Link>
      {CATEGORIES.map(c=>(
        <Link key={c.slug} href={`/products/${c.slug}`} className={cn(base, pathname===`/products/${c.slug}`?active:inactive)}>
          <span>{c.icon}</span><span>{c.name}</span>
        </Link>
      ))}
    </nav>
  );
}
