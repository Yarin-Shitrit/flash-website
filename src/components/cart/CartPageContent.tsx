'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/shared/EmptyState';
import { useCartStore, selectTotalPrice } from '@/store/cart';
import { formatPrice } from '@/lib/utils/format';
import { SHIPPING_COST, FREE_SHIPPING_THRESHOLD } from '@/lib/utils/constants';

export function CartPageContent() {
  const { items, removeItem, updateQuantity, clearCart } = useCartStore();
  const totalPrice = useCartStore(selectTotalPrice);
  const shipping = totalPrice >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = totalPrice + shipping;

  if (items.length === 0) {
    return <EmptyState icon="🛒" title="העגלה שלך ריקה" description="טרם הוספת פריטים לעגלת הקניות"
      action={<Link href="/products"><Button>המשך קניות</Button></Link>} />;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Items */}
      <div className="lg:col-span-2 space-y-4">
        <div className="flex justify-between items-center">
          <p className="text-sm text-[var(--color-graphite-light)]">{items.length} פריטים</p>
          <button onClick={clearCart} className="text-sm text-[var(--color-red)] hover:underline">נקה עגלה</button>
        </div>
        {items.map(item => (
          <div key={item.productId} className="flex items-center gap-4 bg-white p-4 rounded-xl border border-[var(--color-border)] shadow-[var(--shadow-sm)]">
            <div className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden bg-[var(--color-cream-dark)]">
              <Image src={item.image} alt={item.name} fill className="object-contain p-2" sizes="80px" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-[var(--color-ink)] leading-snug">{item.name}</h3>
              <p className="text-[var(--color-red)] font-bold mt-1">{formatPrice(item.price)}</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center border-2 border-[var(--color-border)] rounded-lg overflow-hidden">
                <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="px-3 py-2 hover:bg-[var(--color-cream-dark)] transition-colors"><Minus size={14} /></button>
                <span className="px-4 py-2 font-bold min-w-[40px] text-center">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="px-3 py-2 hover:bg-[var(--color-cream-dark)] transition-colors"><Plus size={14} /></button>
              </div>
              <span className="font-bold text-[var(--color-graphite)] min-w-[60px] text-left">{formatPrice(item.price * item.quantity)}</span>
              <button onClick={() => removeItem(item.productId)} className="p-2 text-[var(--color-graphite-light)] hover:text-[var(--color-red)] transition-colors rounded-lg hover:bg-[var(--color-cream-dark)]">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Order summary sidebar */}
      <div className="bg-white rounded-xl border border-[var(--color-border)] shadow-[var(--shadow-card)] p-5 h-fit sticky top-24 space-y-4">
        <h2 className="text-lg font-bold text-[var(--color-ink)]">סיכום הזמנה</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-[var(--color-graphite-light)]">סכום ביניים</span><span>{formatPrice(totalPrice)}</span></div>
          <div className="flex justify-between"><span className="text-[var(--color-graphite-light)]">משלוח</span>
            <span>{shipping === 0 ? <span className="text-[var(--color-success)]">חינם</span> : formatPrice(shipping)}</span>
          </div>
        </div>
        <div className="border-t border-[var(--color-border)] pt-4 flex justify-between font-bold text-lg">
          <span>סה&quot;כ לתשלום</span>
          <span className="text-[var(--color-red)]">{formatPrice(total)}</span>
        </div>
        {totalPrice < FREE_SHIPPING_THRESHOLD && (
          <p className="text-xs text-center text-[var(--color-graphite-light)] bg-[var(--color-cream-dark)] rounded-lg p-2">
            💡 עוד {formatPrice(FREE_SHIPPING_THRESHOLD - totalPrice)} ותקבלו משלוח חינם!
          </p>
        )}
        <Link href="/checkout"><Button className="w-full" size="lg">לתשלום ←</Button></Link>
        <Link href="/products"><Button variant="outline" className="w-full">המשך קניות</Button></Link>
      </div>
    </div>
  );
}
