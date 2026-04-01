import type { Metadata } from 'next';
import { heebo, secularOne } from '@/styles/fonts';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { ToastProvider } from '@/components/shared/ToastProvider';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'פלאש - ציוד משרדי', template: '%s | פלאש' },
  description: 'פלאש - רשת ציוד משרדי. תמיד אתכם.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} ${secularOne.variable}`}>
      <body className="min-h-screen flex flex-col bg-[var(--color-cream)]">
        {children}
        <CartDrawer />
        <ToastProvider />
      </body>
    </html>
  );
}
