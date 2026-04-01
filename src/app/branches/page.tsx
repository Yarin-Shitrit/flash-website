import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Phone, MapPin, Clock } from 'lucide-react';
import { SAMPLE_BRANCHES } from '@/lib/utils/sampleData';

export const metadata: Metadata = { title:'הסניפים שלנו', description:'מצא סניף פלאש קרוב אליך.' };

const DAYS_HE: Record<string, string> = {
  sunday:'א׳', monday:'ב׳', tuesday:'ג׳', wednesday:'ד׳', thursday:'ה׳', friday:'ו׳', saturday:'ש׳'
};

export default function BranchesPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-8">
        <Container>
          <Breadcrumbs items={[{label:'הסניפים שלנו'}]} className="mb-6" />
          <h1 className="text-2xl font-black text-[var(--color-ink)] mb-2">הסניפים שלנו</h1>
          <p className="text-[var(--color-graphite-light)] mb-8">מצא את הסניף הקרוב אליך</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SAMPLE_BRANCHES.map(branch => (
              <div key={branch.id} className="bg-white rounded-xl border-2 border-[var(--color-border)] shadow-[var(--shadow-card)] p-5 hover:border-[var(--color-orange)] transition-colors">
                <h2 className="font-bold text-lg text-[var(--color-ink)] mb-3">{branch.name}</h2>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2 text-[var(--color-graphite)]">
                    <MapPin size={15} className="text-[var(--color-orange)] shrink-0 mt-0.5" />
                    <span>{branch.address}, {branch.city}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[var(--color-graphite)]">
                    <Phone size={15} className="text-[var(--color-orange)] shrink-0" />
                    <a href={`tel:${branch.phone}`} className="hover:text-[var(--color-red)] transition-colors" dir="ltr">{branch.phone}</a>
                  </div>
                  <div className="flex items-start gap-2 text-[var(--color-graphite)]">
                    <Clock size={15} className="text-[var(--color-orange)] shrink-0 mt-0.5" />
                    <div className="flex flex-col gap-0.5">
                      {Object.entries(branch.hours).map(([day, hours]) => (
                        <span key={day}>{DAYS_HE[day]}: {hours}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <a href={`https://maps.google.com/?q=${branch.latitude},${branch.longitude}`} target="_blank" rel="noopener noreferrer"
                  className="mt-4 inline-block text-xs font-semibold text-[var(--color-red)] hover:underline">
                  פתח במפה ↗
                </a>
              </div>
            ))}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
