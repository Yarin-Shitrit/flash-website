import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ProductDetailClient } from '@/components/products/ProductDetailClient';
import { SAMPLE_PRODUCTS } from '@/lib/utils/sampleData';

type Props = { params: Promise<{ category: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = SAMPLE_PRODUCTS.find(x => x.slug === slug);
  return p ? { title:p.name, description:p.description } : { title:'מוצר לא נמצא' };
}

export default async function ProductDetailPage({ params }: Props) {
  const { category, slug } = await params;
  const product = SAMPLE_PRODUCTS.find(p => p.slug === slug && p.category?.slug === category);
  if (!product) notFound();
  const related = SAMPLE_PRODUCTS.filter(p => p.categoryId === product.categoryId && p.id !== product.id).slice(0,4);
  return (
    <>
      <Header />
      <main className="flex-1 py-8">
        <Container>
          <Breadcrumbs items={[{label:'קטלוג מוצרים',href:'/products'},{label:product.category?.name??'',href:`/products/${category}`},{label:product.name}]} className="mb-6" />
          <ProductDetailClient product={product} related={related} />
        </Container>
      </main>
      <Footer />
    </>
  );
}
