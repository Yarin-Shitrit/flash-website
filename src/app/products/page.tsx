import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CategoryNav } from '@/components/products/CategoryNav';
import { ProductGrid } from '@/components/products/ProductGrid';
import { SAMPLE_PRODUCTS } from '@/lib/utils/sampleData';

export const metadata: Metadata = { title:'קטלוג מוצרים', description:'מבחר ענק של ציוד משרדי.' };

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-8">
        <Container>
          <Breadcrumbs items={[{label:'קטלוג מוצרים'}]} className="mb-6" />
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-black text-[var(--color-ink)]">קטלוג מוצרים</h1>
            <p className="text-sm text-[var(--color-graphite-light)]">{SAMPLE_PRODUCTS.length} מוצרים</p>
          </div>
          <CategoryNav />
          <div className="h-0.5 my-6 bg-gradient-to-l from-transparent via-[var(--color-orange)] to-transparent" />
          <ProductGrid products={SAMPLE_PRODUCTS} />
        </Container>
      </main>
      <Footer />
    </>
  );
}
