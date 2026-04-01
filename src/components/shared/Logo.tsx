import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils/cn';

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
  linkClassName?: string;
}

export function Logo({ className, width = 160, height = 70, linkClassName }: LogoProps) {
  return (
    <Link href="/" className={cn('inline-flex items-center shrink-0', linkClassName)}>
      <Image
        src="/logo.png"
        alt="פלאש - תמיד אתכם"
        width={width}
        height={height}
        className={cn('object-contain', className)}
        priority
      />
    </Link>
  );
}
