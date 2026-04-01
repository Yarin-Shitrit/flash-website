import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = { title: 'הזמנה אושרה! ✓' };

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ order_id?: string }> }) {
  const { order_id } = await searchParams;
  return (
    <>
      <Header />
      <main className="flex-1 py-16">
        <Container size="sm">
          <div className="bg-white rounded-2xl border border-[var(--color-border)] shadow-[var(--shadow-lg)] p-10 text-center space-y-5">
            <div className="flex justify-center">
              <CheckCircle size={72} className="text-[var(--color-success)]" />
            </div>
            <h1 className="text-2xl font-black text-[var(--color-ink)]">ההזמנה אושרה! 🎉</h1>
            {order_id && (
              <p className="text-[var(--color-graphite-light)] text-sm">
                מספר הזמנה: <span className="font-bold text-[var(--color-graphite)]">{order_id}</span>
              </p>
            )}
            <p className="text-[var(--color-graphite)] leading-relaxed">
              תודה על הקנייה! אנחנו נשלח אליך אישור במייל בקרוב.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Link href="/products"><Button>המשך קניות</Button></Link>
              <Link href="/account/orders"><Button variant="outline">ההזמנות שלי</Button></Link>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
