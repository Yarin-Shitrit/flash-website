import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { LoginForm } from '@/components/account/LoginForm';

export const metadata: Metadata = {
  title: 'התחברות',
  description: 'התחבר לחשבון פלאש שלך ונהנה מחוויית קנייה מהירה ונוחה.',
};

export default function LoginPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12">
        <Container size="sm">
          <div className="bg-white rounded-2xl border border-[var(--color-border)] shadow-[var(--shadow-lg)] p-8">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-black text-[var(--color-ink)]">התחברות</h1>
              <p className="text-[var(--color-graphite-light)] mt-2">ברוכים השבים לפלאש!</p>
            </div>
            <LoginForm />
            <p className="text-center text-sm text-[var(--color-graphite-light)] mt-6">
              עדיין אין לך חשבון?{' '}
              <Link href="/register" className="text-[var(--color-red)] font-semibold hover:underline">הירשם עכשיו</Link>
            </p>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
