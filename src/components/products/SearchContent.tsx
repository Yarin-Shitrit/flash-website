'use client';
import { SAMPLE_PRODUCTS } from '@/lib/utils/sampleData';
import { ProductGrid } from './ProductGrid';
import { EmptyState } from '@/components/shared/EmptyState';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function SearchContent({ query }: { query: string }) {
  const results = query.trim()
    ? SAMPLE_PRODUCTS.filter(p =>
        p.name.includes(query) || p.description.includes(query) || p.category?.name.includes(query)
      )
    : SAMPLE_PRODUCTS;
  if (results.length === 0) {
    return <EmptyState icon="🔍" title={`אין תוצאות עבור "${query}"`} description="נסה מילות חיפוש אחרות או עיין בקטגוריות"
      action={<Link href="/products"><Button>לכל המוצרים</Button></Link>} />;
  }
  return (
    <div>
      <p className="text-sm text-[var(--color-graphite-light)] mb-4">{results.length} תוצאות</p>
      <ProductGrid products={results} />
    </div>
  );
}
