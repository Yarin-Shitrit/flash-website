import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CheckoutContent } from '@/components/checkout/CheckoutContent';

export const metadata: Metadata = { title: 'תשלום' };

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-8">
        <Container>
          <Breadcrumbs items={[{ label: 'עגלת קניות', href: '/cart' }, { label: 'תשלום' }]} className="mb-6" />
          <h1 className="text-2xl font-black text-[var(--color-ink)] mb-6">תשלום</h1>
          <CheckoutContent />
        </Container>
      </main>
      <Footer />
    </>
  );
}
