import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ShoppingBag, Settings, MapPin } from 'lucide-react';

export const metadata: Metadata = { title:'החשבון שלי' };

export default function AccountPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-10">
        <Container>
          <h1 className="text-2xl font-black text-[var(--color-ink)] mb-8">החשבון שלי</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { href:'/account/orders', icon:<ShoppingBag size={28}/>, title:'ההזמנות שלי', desc:'צפה בהיסטוריית ההזמנות' },
              { href:'/account/settings', icon:<Settings size={28}/>, title:'הגדרות', desc:'עדכן פרטים אישיים וסיסמה' },
              { href:'/branches', icon:<MapPin size={28}/>, title:'סניפים', desc:'מצא סניף קרוב' },
            ].map(item=>(
              <Link key={item.href} href={item.href} className="bg-white rounded-xl border-2 border-[var(--color-border)] p-6 hover:border-[var(--color-orange)] transition-colors group">
                <div className="text-[var(--color-orange)] mb-3 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h2 className="font-bold text-[var(--color-ink)] mb-1">{item.title}</h2>
                <p className="text-sm text-[var(--color-graphite-light)]">{item.desc}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/login"><Button variant="outline">התנתק</Button></Link>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
