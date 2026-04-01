import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/home/HeroSection';
import { BrandIntro } from '@/components/home/BrandIntro';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ProductGrid } from '@/components/products/ProductGrid';
import { SAMPLE_PRODUCTS } from '@/lib/utils/sampleData';

export const metadata: Metadata = {
  title: 'פלאש - ציוד משרדי | תמיד אתכם',
  description: 'רשת פלאש ציוד משרדי — מבחר ענק של נייר, כלי כתיבה, ריהוט משרדי ועוד.',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'פלאש',
  url: 'https://flash.co.il',
  logo: 'https://flash.co.il/logo.png',
  description: 'פלאש - רשת ציוד משרדי. תמיד אתכם.',
};

const featuredProducts = SAMPLE_PRODUCTS.filter((p) => p.featured);

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Header />
      <main className="flex-1">
        <HeroSection />
        {/* Featured products */}
        <section className="py-12">
          <Container>
            <h2 className="text-2xl font-black text-[var(--color-ink)] mb-6 text-right">מוצרים מומלצים</h2>
            <ProductGrid products={featuredProducts} />
          </Container>
        </section>
        <BrandIntro />
        {/* CTA banner */}
        <section className="py-12 bg-[var(--color-graphite)] text-[var(--color-cream)]">
          <Container>
            <div className="flex flex-col md:flex-row-reverse items-center justify-between gap-6">
              <div className="text-right">
                <h2 className="text-2xl font-black mb-1">מוכנים לגלות את הקטלוג?</h2>
                <p className="text-white/70">אלפי מוצרים, מחירים משתלמים, משלוח מהיר</p>
              </div>
              <Link href="/products"><Button variant="secondary" size="lg">לקטלוג המלא ←</Button></Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
