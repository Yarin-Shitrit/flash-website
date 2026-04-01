'use client';
import Link from 'next/link';
import Image from 'next/image';
import { X, ShoppingCart, Trash2, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCartStore, selectTotalPrice } from '@/store/cart';
import { formatPrice } from '@/lib/utils/format';
import { SHIPPING_COST, FREE_SHIPPING_THRESHOLD } from '@/lib/utils/constants';

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity } = useCartStore();
  const totalPrice = useCartStore(selectTotalPrice);
  const shipping = totalPrice >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = totalPrice + shipping;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={closeCart} />
      {/* Drawer from left */}
      <div className="absolute top-0 left-0 h-full w-full max-w-md bg-[var(--color-cream)] shadow-2xl flex flex-col animate-slide-in-left">
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-[var(--color-bg-header)] text-white">
          <button onClick={closeCart} className="p-1 rounded hover:bg-white/10 transition-colors" aria-label="סגור">
            <X size={20} />
          </button>
          <div className="flex items-center gap-2 font-bold text-lg">
            <span>עגלת קניות</span>
            <ShoppingCart size={20} />
          </div>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-16">
              <ShoppingCart size={48} className="text-[var(--color-border)]" />
              <p className="font-semibold text-[var(--color-graphite-light)]">העגלה שלך ריקה</p>
              <Button variant="outline" onClick={closeCart}>המשך קניות</Button>
            </div>
          ) : items.map(item => (
            <div key={item.productId} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-[var(--color-border)]">
              <div className="relative w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-[var(--color-cream-dark)]">
                <Image src={item.image} alt={item.name} fill className="object-contain p-1" sizes="64px" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[var(--color-ink)] line-clamp-2">{item.name}</p>
                <p className="text-sm font-bold text-[var(--color-red)] mt-0.5">{formatPrice(item.price)}</p>
              </div>
              <div className="flex flex-col items-center gap-2 shrink-0">
                <button onClick={() => removeItem(item.productId)} className="text-[var(--color-graphite-light)] hover:text-[var(--color-red)] transition-colors">
                  <Trash2 size={14} />
                </button>
                <div className="flex items-center border border-[var(--color-border)] rounded-lg overflow-hidden">
                  <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="px-2 py-1 hover:bg-[var(--color-cream-dark)] transition-colors">
                    <Plus size={11} />
                  </button>
                  <span className="px-2 py-1 text-sm font-bold min-w-[24px] text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="px-2 py-1 hover:bg-[var(--color-cream-dark)] transition-colors">
                    <Minus size={11} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer summary */}
        {items.length > 0 && (
          <div className="p-4 border-t border-[var(--color-border)] bg-white space-y-3">
            {totalPrice < FREE_SHIPPING_THRESHOLD && (
              <p className="text-xs text-center text-[var(--color-graphite-light)]">
                עוד {formatPrice(FREE_SHIPPING_THRESHOLD - totalPrice)} למשלוח חינם! 🎉
              </p>
            )}
            <div className="space-y-1 text-sm text-[var(--color-graphite)]">
              <div className="flex justify-between"><span>סכום ביניים</span><span>{formatPrice(totalPrice)}</span></div>
              <div className="flex justify-between"><span>משלוח</span><span>{shipping === 0 ? 'חינם ✓' : formatPrice(shipping)}</span></div>
              <div className="flex justify-between font-bold text-[var(--color-ink)] pt-2 border-t border-[var(--color-border)]">
                <span>סה&quot;כ</span><span className="text-[var(--color-red)]">{formatPrice(total)}</span>
              </div>
            </div>
            <Link href="/checkout" onClick={closeCart}>
              <Button className="w-full" size="lg">לתשלום ←</Button>
            </Link>
            <Link href="/cart" onClick={closeCart}>
              <Button variant="outline" className="w-full">צפה בעגלה המלאה</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
