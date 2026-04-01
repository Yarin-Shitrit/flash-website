'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useCartStore, selectTotalPrice } from '@/store/cart';
import { formatPrice } from '@/lib/utils/format';
import { SHIPPING_COST, FREE_SHIPPING_THRESHOLD } from '@/lib/utils/constants';

const schema = z.object({
  firstName: z.string().min(2, 'שם פרטי נדרש'),
  lastName: z.string().min(2, 'שם משפחה נדרש'),
  email: z.string().email('כתובת מייל לא תקינה'),
  phone: z.string().min(9, 'מספר טלפון לא תקין'),
  street: z.string().min(3, 'כתובת נדרשת'),
  city: z.string().min(2, 'עיר נדרשת'),
  zipCode: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

export function CheckoutContent() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { items, clearCart } = useCartStore();
  const totalPrice = useCartStore(selectTotalPrice);
  const shipping = totalPrice >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = totalPrice + shipping;

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-[var(--color-graphite-light)] mb-4">העגלה שלך ריקה</p>
        <Link href="/products"><Button>לקטלוג המוצרים</Button></Link>
      </div>
    );
  }

  const onSubmit = async (_data: FormData) => {
    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 1500));
    const orderId = `FL-${Date.now().toString().slice(-6)}`;
    clearCart();
    router.push(`/checkout/success?order_id=${orderId}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        {/* Shipping address */}
        <div className="bg-white rounded-xl border border-[var(--color-border)] p-6">
          <h2 className="text-lg font-bold text-[var(--color-ink)] mb-5">פרטי משלוח</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="שם פרטי" error={errors.firstName?.message} {...register('firstName')} />
            <Input label="שם משפחה" error={errors.lastName?.message} {...register('lastName')} />
            <Input label="אימייל" type="email" error={errors.email?.message} {...register('email')} />
            <Input label="טלפון" type="tel" dir="ltr" error={errors.phone?.message} {...register('phone')} />
            <div className="sm:col-span-2">
              <Input label="כתובת" error={errors.street?.message} {...register('street')} />
            </div>
            <Input label="עיר" error={errors.city?.message} {...register('city')} />
            <Input label="מיקוד (אופציונלי)" {...register('zipCode')} />
          </div>
        </div>
        {/* Payment (mock) */}
        <div className="bg-white rounded-xl border border-[var(--color-border)] p-6">
          <h2 className="text-lg font-bold text-[var(--color-ink)] mb-3">פרטי תשלום</h2>
          <div className="bg-[var(--color-cream-dark)] rounded-lg p-4 text-center">
            <p className="text-sm text-[var(--color-graphite-light)]">🔒 מצב בדיקה — תשלום מדומה (Mock Mode)</p>
            <p className="text-xs text-[var(--color-graphite-light)] mt-1">לא יחויב אמצעי תשלום אמיתי</p>
          </div>
        </div>
      </div>

      {/* Order summary */}
      <div className="bg-white rounded-xl border border-[var(--color-border)] p-5 h-fit sticky top-24 space-y-4">
        <h2 className="text-lg font-bold text-[var(--color-ink)]">סיכום הזמנה</h2>
        <div className="space-y-2 text-sm max-h-48 overflow-y-auto">
          {items.map(item => (
            <div key={item.productId} className="flex justify-between gap-2">
              <span className="text-[var(--color-graphite-light)] truncate">{item.name} ×{item.quantity}</span>
              <span className="shrink-0">{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-[var(--color-border)] pt-3 space-y-1 text-sm">
          <div className="flex justify-between"><span className="text-[var(--color-graphite-light)]">משלוח</span><span>{shipping === 0 ? 'חינם' : formatPrice(shipping)}</span></div>
          <div className="flex justify-between font-bold text-base pt-1">
            <span>סה&quot;כ</span><span className="text-[var(--color-red)]">{formatPrice(total)}</span>
          </div>
        </div>
        <Button type="submit" isLoading={isSubmitting} className="w-full" size="lg">
          אשר הזמנה ושלם
        </Button>
      </div>
    </form>
  );
}
