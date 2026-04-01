import { ProductCard } from './ProductCard';
import { ProductCardSkeleton } from '@/components/ui/Skeleton';
import type { Product } from '@/types/product';

interface Props { products: Product[]; isLoading?: boolean; skeletonCount?: number; }

export function ProductGrid({ products, isLoading, skeletonCount = 8 }: Props) {
  const grid = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5';
  if (isLoading) return <div className={grid}>{Array.from({length:skeletonCount}).map((_,i)=><ProductCardSkeleton key={i}/>)}</div>;
  return <div className={grid}>{products.map(p=><ProductCard key={p.id} product={p}/>)}</div>;
}
