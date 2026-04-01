import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { SearchContent } from '@/components/products/SearchContent';

export const metadata: Metadata = { title: 'חיפוש מוצרים' };

interface Props { searchParams: Promise<{ q?: string }>; }

export default async function SearchPage({ searchParams }: Props) {
  const { q = '' } = await searchParams;
  return (
    <>
      <Header />
      <main className="flex-1 py-8">
        <Container>
          <Breadcrumbs items={[{ label: 'חיפוש' }]} className="mb-6" />
          <h1 className="text-2xl font-black text-[var(--color-ink)] mb-6">
            {q ? `תוצאות עבור "${q}"` : 'חיפוש מוצרים'}
          </h1>
          <SearchContent query={q} />
        </Container>
      </main>
      <Footer />
    </>
  );
}
