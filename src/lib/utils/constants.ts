export const SITE_NAME = 'פלאש';
export const SITE_NAME_EN = 'Flash';
export const SITE_SLOGAN = 'תמיד אתכם';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const CATEGORIES = [
  { slug: 'paper', name: 'נייר ומוצרי נייר', icon: '📄', sortOrder: 1 },
  { slug: 'writing-tools', name: 'כלי כתיבה', icon: '✏️', sortOrder: 2 },
  { slug: 'office-furniture', name: 'ריהוט משרדי', icon: '🪑', sortOrder: 3 },
  { slug: 'printers-ink', name: 'מדפסות ודיו', icon: '🖨️', sortOrder: 4 },
  { slug: 'filing-organization', name: 'תיוק וארגון', icon: '📁', sortOrder: 5 },
] as const;

export type CategorySlug = typeof CATEGORIES[number]['slug'];

export const NAV_LINKS = [
  { href: '/about', label: 'אודותינו והרשת' },
  { href: '/branches', label: 'הסניפים שלנו' },
  { href: '/products', label: 'קטלוג מוצרים' },
] as const;

export const ORDER_STATUSES = {
  PENDING: 'ממתין לאישור',
  CONFIRMED: 'אושר',
  PROCESSING: 'בעיבוד',
  SHIPPED: 'נשלח',
  DELIVERED: 'נמסר',
  CANCELLED: 'בוטל',
} as const;

export const SHIPPING_COST = 25; // ILS
export const FREE_SHIPPING_THRESHOLD = 200; // ILS

export const PRODUCTS_PER_PAGE = 24;
