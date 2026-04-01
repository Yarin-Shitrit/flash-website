'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Plus, Minus, ShoppingCart, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { PriceTag } from '@/components/shared/PriceTag';
import { ProductGrid } from './ProductGrid';
import { useCartStore } from '@/store/cart';
import type { Product } from '@/types/product';

export function ProductDetailClient({ product, related }: { product: Product; related: Product[] }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCartStore();
  const image = product.images[0] || 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=600&h=400&fit=crop';

  const handleAdd = () => {
    addItem({ productId:product.id, name:product.name, price:product.price, image, quantity:qty, slug:product.slug, categorySlug:product.category?.slug??'' });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Image */}
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-[var(--color-cream-dark)] border border-[var(--color-border)]">
          <Image src={image} alt={product.name} fill className="object-contain p-8" sizes="(max-width:768px)100vw,50vw" />
        </div>
        {/* Info */}
        <div className="flex flex-col gap-5">
          {product.category && <p className="text-sm text-[var(--color-orange)] font-semibold">{product.category.name}</p>}
          <h1 className="text-2xl md:text-3xl font-black text-[var(--color-ink)]">{product.name}</h1>
          <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />
          <div className="flex items-center gap-2">
            {product.inStock
              ? <Badge variant="success">✓ במלאי</Badge>
              : <Badge variant="error">אזל מהמלאי</Badge>}
            <span className="text-xs text-[var(--color-graphite-light)]">מק&quot;ט: {product.sku}</span>
          </div>
          <p className="text-[var(--color-graphite)] leading-relaxed">{product.description}</p>
          {product.inStock && (
            <div className="flex items-center gap-4">
              <div className="flex items-center border-2 border-[var(--color-border)] rounded-lg overflow-hidden">
                <button onClick={()=>setQty(Math.max(1,qty-1))} className="px-3 py-2 hover:bg-[var(--color-cream-dark)] transition-colors"><Minus size={16}/></button>
                <span className="px-4 py-2 font-bold min-w-[44px] text-center">{qty}</span>
                <button onClick={()=>setQty(qty+1)} className="px-3 py-2 hover:bg-[var(--color-cream-dark)] transition-colors"><Plus size={16}/></button>
              </div>
              <Button size="lg" onClick={handleAdd} className="flex-1 gap-2">
                {added ? <><Check size={18}/>נוסף!</> : <><ShoppingCart size={18}/>הוסף לעגלה</>}
              </Button>
            </div>
          )}
        </div>
      </div>
      {related.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-[var(--color-ink)] mb-5">מוצרים דומים</h2>
          <ProductGrid products={related} />
        </div>
      )}
    </div>
  );
}
