import { cn } from '@/lib/utils/cn';
import { formatPrice } from '@/lib/utils/format';

interface PriceTagProps {
  price: number;
  compareAtPrice?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function PriceTag({ price, compareAtPrice, size = 'md', className }: PriceTagProps) {
  const sizes = { sm: 'text-sm', md: 'text-lg', lg: 'text-2xl' };
  const hasSale = compareAtPrice && compareAtPrice > price;

  return (
    <div className={cn('flex items-center gap-2 flex-wrap', className)}>
      <span className={cn('font-bold text-[var(--color-red)]', sizes[size])}>
        {formatPrice(price)}
      </span>
      {hasSale && (
        <span className="text-sm text-[var(--color-graphite-light)] line-through">
          {formatPrice(compareAtPrice)}
        </span>
      )}
    </div>
  );
}
