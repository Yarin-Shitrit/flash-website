'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ShoppingCart, User, Menu, X, Search } from 'lucide-react';
import { Logo } from '@/components/shared/Logo';
import { Container } from '@/components/ui/Container';
import { NAV_LINKS } from '@/lib/utils/constants';
import { useCartStore } from '@/store/cart';
import { cn } from '@/lib/utils/cn';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  // Select items directly so Zustand tracks reactivity (getters are not reactive)
  const items = useCartStore((s) => s.items);
  const openCart = useCartStore((s) => s.openCart);
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  // Avoid SSR/hydration mismatch from Zustand persist
  useEffect(() => { setMounted(true); }, []);

  return (
    <header className="sticky top-0 z-40 bg-[var(--color-bg-header)] text-[var(--color-cream)] shadow-lg">
      <Container>
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Left icons */}
          <div className="flex items-center gap-1">
            <button onClick={openCart} aria-label="עגלת קניות"
              className="relative p-2 rounded-lg hover:bg-white/10 transition-colors">
              <ShoppingCart size={22} />
              {mounted && totalItems > 0 && (
                <span className="absolute -top-1 -left-1 bg-[var(--color-red)] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-fade-in">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>
            <Link href="/account" aria-label="החשבון שלי" className="p-2 rounded-lg hover:bg-white/10 transition-colors">
              <User size={22} />
            </Link>
            <Link href="/search" aria-label="חיפוש" className="p-2 rounded-lg hover:bg-white/10 transition-colors">
              <Search size={22} />
            </Link>
          </div>

          {/* Center nav (desktop) */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}
                className="px-4 py-2 rounded-lg text-sm font-semibold hover:bg-white/10 transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: Logo */}
          <Logo width={130} height={52} />

          {/* Mobile hamburger */}
          <button className={cn('md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors')}
            onClick={() => setMobileOpen(!mobileOpen)} aria-label="תפריט">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[var(--color-graphite)]">
          <Container>
            <nav className="py-3 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href}
                  className="px-4 py-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition-colors"
                  onClick={() => setMobileOpen(false)}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
