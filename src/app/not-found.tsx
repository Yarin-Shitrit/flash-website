import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1 py-24">
        <Container size="sm">
          <div className="text-center space-y-5">
            <p className="text-8xl font-black text-[var(--color-red)]">404</p>
            <h1 className="text-2xl font-black text-[var(--color-ink)]">הדף לא נמצא</h1>
            <p className="text-[var(--color-graphite-light)]">הדף שחיפשת אינו קיים או הוסר.</p>
            <Link href="/"><Button>חזרה לדף הבית</Button></Link>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
