import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { CartPageContent } from '@/components/cart/CartPageContent';

export const metadata: Metadata = {
  title: 'עגלת קניות',
  description: 'צפה בפריטים בעגלת הקניות שלך וסיים את הרכישה בפלאש ציוד משרדי.',
};

export default function CartPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-8">
        <Container>
          <Breadcrumbs items={[{ label: 'עגלת קניות' }]} className="mb-6" />
          <h1 className="text-2xl font-black text-[var(--color-ink)] mb-6">עגלת קניות</h1>
          <CartPageContent />
        </Container>
      </main>
      <Footer />
    </>
  );
}
