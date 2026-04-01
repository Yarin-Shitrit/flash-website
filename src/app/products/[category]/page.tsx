import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CategoryNav } from '@/components/products/CategoryNav';
import { ProductGrid } from '@/components/products/ProductGrid';
import { CATEGORIES } from '@/lib/utils/constants';
import { SAMPLE_PRODUCTS } from '@/lib/utils/sampleData';

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = CATEGORIES.find(c => c.slug === category);
  return cat
    ? { title: cat.name, description: `קנה ${cat.name} באיכות גבוהה במחירים משתלמים בפלאש ציוד משרדי.` }
    : { title: 'קטגוריה לא נמצאה', description: 'הקטגוריה המבוקשת לא נמצאה.' };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const cat = CATEGORIES.find(c => c.slug === category);
  if (!cat) notFound();
  const products = SAMPLE_PRODUCTS.filter(p => p.category?.slug === category);
  return (
    <>
      <Header />
      <main className="flex-1 py-8">
        <Container>
          <Breadcrumbs items={[{label:'קטלוג מוצרים',href:'/products'},{label:cat.name}]} className="mb-6" />
          <h1 className="text-2xl font-black text-[var(--color-ink)] mb-6">{cat.icon} {cat.name}</h1>
          <CategoryNav />
          <div className="h-0.5 my-6 bg-gradient-to-l from-transparent via-[var(--color-orange)] to-transparent" />
          {products.length > 0 ? <ProductGrid products={products} /> : (
            <div className="py-16 text-center text-[var(--color-graphite-light)]">
              <p className="text-5xl mb-4">📦</p><p className="font-semibold">אין מוצרים בקטגוריה זו כרגע</p>
            </div>
          )}
        </Container>
      </main>
      <Footer />
    </>
  );
}
