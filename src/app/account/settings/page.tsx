import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = { title:'הגדרות חשבון' };

export default function SettingsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-10">
        <Container size="md">
          <Breadcrumbs items={[{label:'החשבון שלי',href:'/account'},{label:'הגדרות'}]} className="mb-6" />
          <h1 className="text-2xl font-black text-[var(--color-ink)] mb-8">הגדרות חשבון</h1>
          <div className="bg-white rounded-xl border border-[var(--color-border)] p-6 space-y-5">
            <h2 className="text-lg font-bold text-[var(--color-ink)]">פרטים אישיים</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="שם פרטי" defaultValue="ישראל" />
              <Input label="שם משפחה" defaultValue="ישראלי" />
              <Input label="אימייל" type="email" defaultValue="israel@example.com" />
              <Input label="טלפון" type="tel" />
            </div>
            <Button>שמור שינויים</Button>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
