import { Heebo, Secular_One } from 'next/font/google';

export const heebo = Heebo({
  subsets: ['hebrew', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-heebo',
  display: 'swap',
});

export const secularOne = Secular_One({
  subsets: ['hebrew', 'latin'],
  weight: ['400'],
  variable: '--font-secular',
  display: 'swap',
});
