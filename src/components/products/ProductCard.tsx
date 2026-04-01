'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { PriceTag } from '@/components/shared/PriceTag';
import { useCartStore } from '@/store/cart';
import { useToastStore } from '@/store/toast';
import type { Product } from '@/types/product';

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.addToast);
  const [added, setAdded] = useState(false);

  const image = product.images[0] || 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=400&h=300&fit=crop';
  const href = `/products/${product.category?.slug ?? 'all'}/${product.slug}`;
  const hasSale = product.compareAtPrice && product.compareAtPrice > product.price;

  function handleAddToCart() {
    addItem({ productId: product.id, name: product.name, price: product.price, image, quantity: 1, slug: product.slug, categorySlug: product.category?.slug ?? '' });
    addToast(`${product.name} נוסף לעגלה`, 'success');
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="group bg-white rounded-xl border border-[var(--color-border)] shadow-[var(--shadow-card)] overflow-hidden transition-all duration-200 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5 flex flex-col">
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden bg-[var(--color-cream-dark)]">
        <Image src={image} alt={product.name} fill className="object-contain p-4 group-hover:scale-105 transition-transform duration-300" sizes="(max-width:640px)100vw,(max-width:1024px)50vw,25vw" />
        {hasSale && <Badge variant="sale" className="absolute top-2 right-2 rotate-[-2deg]">מבצע!</Badge>}
        {product.featured && !hasSale && <Badge variant="new" className="absolute top-2 right-2">מומלץ</Badge>}
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/75 flex items-center justify-center">
            <Badge variant="outline" className="text-[var(--color-graphite)] border-[var(--color-graphite)]">אזל מהמלאי</Badge>
          </div>
        )}
      </Link>
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="flex-1">
          <Link href={href}>
            <h3 className="font-semibold text-[var(--color-ink)] leading-snug hover:text-[var(--color-red)] transition-colors line-clamp-2 text-sm">{product.name}</h3>
          </Link>
          {product.category && <p className="text-xs text-[var(--color-graphite-light)] mt-0.5">{product.category.name}</p>}
        </div>
        <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} />
        <Button
          size="sm"
          className={`w-full gap-1.5 transition-colors ${added ? 'bg-[var(--color-success)] hover:bg-[var(--color-success)]' : ''}`}
          disabled={!product.inStock}
          onClick={handleAddToCart}
        >
          {added ? <Check size={14} /> : <ShoppingCart size={14} />}
          {!product.inStock ? 'אזל מהמלאי' : added ? 'נוסף לעגלה!' : 'הוסף לעגלה'}
        </Button>
      </div>
    </div>
  );
}
