import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { EmptyState } from '@/components/shared/EmptyState';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export const metadata: Metadata = { title:'ההזמנות שלי' };

export default function OrdersPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-10">
        <Container>
          <Breadcrumbs items={[{label:'החשבון שלי',href:'/account'},{label:'הזמנות'}]} className="mb-6" />
          <h1 className="text-2xl font-black text-[var(--color-ink)] mb-8">ההזמנות שלי</h1>
          <EmptyState icon="📦" title="אין הזמנות עדיין" description="לאחר שתבצע הזמנה, היא תופיע כאן."
            action={<Link href="/products"><Button>התחל לקנות</Button></Link>} />
        </Container>
      </main>
      <Footer />
    </>
  );
}
