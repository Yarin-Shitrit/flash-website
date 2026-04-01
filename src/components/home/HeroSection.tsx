import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-cream-dark)] py-16 md:py-24">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg,#3A3A3A,#3A3A3A 1px,transparent 1px,transparent 40px)' }} />
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-l from-transparent via-[var(--color-orange)] to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-l from-transparent via-[var(--color-red)] to-transparent" />
      <Container>
        <div className="flex flex-col md:flex-row-reverse items-center gap-10 md:gap-16">
          <div className="shrink-0">
            <Image src="/logo.png" alt="פלאש - תמיד אתכם" width={340} height={150}
              className="object-contain drop-shadow-xl" priority />
          </div>
          <div className="flex flex-col items-start gap-5 text-right">
            <div className="inline-flex items-center gap-2 bg-[var(--color-orange)] text-white text-xs font-bold px-3 py-1 rounded rotate-[-1deg] shadow">
              ✏️ כל מה שצריך למשרד
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-[var(--color-ink)] leading-tight">
              ציוד משרדי<br /><span className="text-[var(--color-red)]">איכותי ומשתלם</span>
            </h1>
            <p className="text-lg text-[var(--color-graphite-light)] leading-relaxed max-w-md">
              מבחר ענק של נייר, כלי כתיבה, ריהוט משרדי ועוד — הכל בסניפים ברחבי הארץ ובאתר.
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              <Link href="/products"><Button size="lg">לקטלוג המוצרים ←</Button></Link>
              <Link href="/branches"><Button variant="outline" size="lg">מצא סניף</Button></Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
