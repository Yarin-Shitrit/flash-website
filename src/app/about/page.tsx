import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

export const metadata: Metadata = {
  title: 'אודותינו והרשת',
  description: 'הכירו את רשת פלאש ציוד משרדי — הסיפור, הערכים, הרשת.',
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-10">
        <Container>
          <Breadcrumbs items={[{ label: 'אודותינו והרשת' }]} className="mb-6" />
          <h1 className="text-3xl font-black text-[var(--color-ink)] mb-2">אודותינו והרשת</h1>
          <div className="h-0.5 w-24 bg-gradient-to-l from-transparent via-[var(--color-orange)] to-transparent mb-8" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-5">
              <div className="p-6 bg-white rounded-xl border border-[var(--color-border)] shadow-[var(--shadow-card)]">
                <h2 className="text-xl font-bold text-[var(--color-red)] mb-3">✏️ הסיפור שלנו</h2>
                <p className="text-[var(--color-graphite)] leading-relaxed">
                  רשת פלאש נוסדה מתוך אהבה לציוד משרדי איכותי ורצון לספק לעסקים ולפרטיים את הכלים הטובים ביותר.
                  לאורך השנים גדלנו להיות אחת הרשתות המובילות בישראל בתחום ציוד המשרד.
                </p>
              </div>
              <div className="p-6 bg-white rounded-xl border border-[var(--color-border)] shadow-[var(--shadow-card)]">
                <h2 className="text-xl font-bold text-[var(--color-red)] mb-3">🎯 המשימה שלנו</h2>
                <p className="text-[var(--color-graphite)] leading-relaxed">
                  &quot;תמיד אתכם&quot; — זו לא רק סיסמה, זו הבטחה. אנחנו כאן כדי לדאוג שלמשרד שלכם
                  יהיה תמיד כל מה שצריך, במחיר הוגן ועם שירות חם ואישי.
                </p>
              </div>
            </div>
            <div className="space-y-5">
              <div className="p-6 bg-[var(--color-cream-dark)] rounded-xl border-2 border-[var(--color-orange)]">
                <h2 className="text-xl font-bold text-[var(--color-orange)] mb-4">📊 פלאש במספרים</h2>
                <div className="grid grid-cols-2 gap-4">
                  {([['20+', 'שנות ניסיון'], ['15+', 'סניפים'], ['5,000+', 'מוצרים'], ['50,000+', 'לקוחות']] as const).map(([n, l]) => (
                    <div key={l} className="text-center">
                      <div className="text-2xl font-black text-[var(--color-red)]">{n}</div>
                      <div className="text-xs text-[var(--color-graphite-light)]">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6 bg-white rounded-xl border border-[var(--color-border)] shadow-[var(--shadow-card)]">
                <h2 className="text-xl font-bold text-[var(--color-red)] mb-3">⭐ הערכים שלנו</h2>
                <ul className="space-y-2">
                  {['איכות ללא פשרות', 'שירות אישי וחם', 'מחירים הוגנים', 'נוכחות ברחבי הארץ'].map((v) => (
                    <li key={v} className="flex items-center gap-2 text-[var(--color-graphite)]">
                      <span className="text-[var(--color-orange)] font-bold">✓</span>{v}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
