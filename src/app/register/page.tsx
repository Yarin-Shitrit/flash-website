import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { RegisterForm } from '@/components/account/RegisterForm';

export const metadata: Metadata = {
  title: 'הרשמה',
  description: 'צור חשבון חדש בפלאש ציוד משרדי וקבל גישה להזמנות, היסטוריה ועוד.',
};

export default function RegisterPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12">
        <Container size="sm">
          <div className="bg-white rounded-2xl border border-[var(--color-border)] shadow-[var(--shadow-lg)] p-8">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-black text-[var(--color-ink)]">הרשמה</h1>
              <p className="text-[var(--color-graphite-light)] mt-2">צור חשבון חדש בפלאש</p>
            </div>
            <RegisterForm />
            <p className="text-center text-sm text-[var(--color-graphite-light)] mt-6">
              כבר יש לך חשבון?{' '}
              <Link href="/login" className="text-[var(--color-red)] font-semibold hover:underline">התחבר</Link>
            </p>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
