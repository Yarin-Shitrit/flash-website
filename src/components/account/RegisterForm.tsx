'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useState } from 'react';

const schema = z.object({
  firstName: z.string().min(2,'שם פרטי נדרש'),
  lastName: z.string().min(2,'שם משפחה נדרש'),
  email: z.string().email('כתובת מייל לא תקינה'),
  phone: z.string().optional(),
  password: z.string().min(6,'סיסמה חייבת להיות לפחות 6 תווים'),
  confirmPassword: z.string(),
}).refine(d=>d.password===d.confirmPassword, { message:'הסיסמאות אינן תואמות', path:['confirmPassword'] });
type FormData = z.infer<typeof schema>;

export function RegisterForm() {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState:{errors} } = useForm<FormData>({ resolver:zodResolver(schema) });
  const onSubmit = async (data: FormData) => {
    setLoading(true);
    await new Promise(r=>setTimeout(r,1000));
    setLoading(false);
    console.log('Register:', data.email);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Input label="שם פרטי" error={errors.firstName?.message} {...register('firstName')} />
        <Input label="שם משפחה" error={errors.lastName?.message} {...register('lastName')} />
      </div>
      <Input label="אימייל" type="email" error={errors.email?.message} {...register('email')} />
      <Input label="טלפון (אופציונלי)" type="tel" {...register('phone')} />
      <Input label="סיסמה" type="password" error={errors.password?.message} {...register('password')} />
      <Input label="אימות סיסמה" type="password" error={errors.confirmPassword?.message} {...register('confirmPassword')} />
      <Button type="submit" isLoading={loading} className="w-full" size="lg">הרשמה</Button>
    </form>
  );
}
