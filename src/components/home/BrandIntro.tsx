import { Container } from '@/components/ui/Container';
import { Award, Users, Truck } from 'lucide-react';

const features = [
  { icon: Award, title: 'מוצרים מקצועיים', desc: 'מותגים מובילים בתחום הציוד המשרדי' },
  { icon: Users, title: 'שירות אישי', desc: 'צוות מומחים לשירותכם בכל הסניפים' },
  { icon: Truck, title: 'משלוח מהיר', desc: 'משלוח לכל הארץ תוך 1–3 ימי עסקים' },
];

export function BrandIntro() {
  return (
    <section className="py-14 bg-[var(--color-cream)]">
      <Container>
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-black text-[var(--color-ink)] mb-2">למה לבחור בפלאש?</h2>
          <div className="h-0.5 w-32 mx-auto bg-gradient-to-l from-transparent via-[var(--color-orange)] to-transparent" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center text-center p-6 rounded-xl bg-white border-2 border-[var(--color-cream-dark)] shadow-[var(--shadow-card)] hover:border-[var(--color-orange)] transition-colors group">
              <div className="text-[var(--color-orange)] mb-3 group-hover:scale-110 transition-transform">
                <Icon size={28} />
              </div>
              <h3 className="font-bold text-[var(--color-ink)] mb-1">{title}</h3>
              <p className="text-sm text-[var(--color-graphite-light)]">{desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
