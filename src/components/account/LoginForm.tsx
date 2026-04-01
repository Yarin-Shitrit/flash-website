'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useState } from 'react';
import Link from 'next/link';

const schema = z.object({
  email: z.string().email('כתובת מייל לא תקינה'),
  password: z.string().min(6, 'סיסמה חייבת להיות לפחות 6 תווים'),
});
type FormData = z.infer<typeof schema>;

export function LoginForm() {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState:{errors} } = useForm<FormData>({ resolver:zodResolver(schema) });
  const onSubmit = async (data: FormData) => {
    setLoading(true);
    await new Promise(r=>setTimeout(r,1000));
    setLoading(false);
    console.log('Login:', data.email);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input label="כתובת אימייל" type="email" error={errors.email?.message} {...register('email')} />
      <Input label="סיסמה" type="password" error={errors.password?.message} {...register('password')} />
      <div className="text-left">
        <Link href="#" className="text-xs text-[var(--color-red)] hover:underline">שכחת סיסמה?</Link>
      </div>
      <Button type="submit" isLoading={loading} className="w-full" size="lg">התחברות</Button>
    </form>
  );
}
