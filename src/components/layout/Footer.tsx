import Link from 'next/link';
import { Logo } from '@/components/shared/Logo';
import { Container } from '@/components/ui/Container';
import { Phone, Mail, MapPin } from 'lucide-react';
import { NAV_LINKS, SITE_SLOGAN } from '@/lib/utils/constants';

export function Footer() {
  return (
    <footer className="bg-[var(--color-bg-footer)] text-[var(--color-cream)] mt-auto">
      <div className="border-b border-white/10 py-10">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col gap-4">
              <Logo width={140} height={58} className="brightness-0 invert" />
              <p className="text-sm text-white/70" style={{ fontFamily: 'var(--font-secular)' }}>{SITE_SLOGAN}</p>
              <p className="text-sm text-white/60 leading-relaxed">רשת פלאש מציעה ציוד משרדי איכותי לעסקים ולפרטיים ברחבי הארץ.</p>
            </div>
            <div>
              <h3 className="font-bold text-[var(--color-orange)] mb-4 text-sm uppercase tracking-wider">ניווט מהיר</h3>
              <ul className="space-y-2">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}><Link href={l.href} className="text-sm text-white/70 hover:text-[var(--color-orange)] transition-colors">{l.label}</Link></li>
                ))}
                <li><Link href="/cart" className="text-sm text-white/70 hover:text-[var(--color-orange)] transition-colors">עגלת קניות</Link></li>
                <li><Link href="/account" className="text-sm text-white/70 hover:text-[var(--color-orange)] transition-colors">החשבון שלי</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-[var(--color-orange)] mb-4 text-sm uppercase tracking-wider">צרו קשר</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm text-white/70"><Phone size={14} className="text-[var(--color-orange)] shrink-0" /><span dir="ltr">03-000-0000</span></li>
                <li className="flex items-center gap-2 text-sm text-white/70"><Mail size={14} className="text-[var(--color-orange)] shrink-0" /><span>info@flash.co.il</span></li>
                <li className="flex items-start gap-2 text-sm text-white/70"><MapPin size={14} className="text-[var(--color-orange)] shrink-0 mt-0.5" /><span>ישראל</span></li>
              </ul>
            </div>
          </div>
        </Container>
      </div>
      <div className="py-4">
        <Container>
          <p className="text-center text-xs text-white/40">© {new Date().getFullYear()} פלאש ציוד משרדי. כל הזכויות שמורות.</p>
        </Container>
      </div>
    </footer>
  );
}
