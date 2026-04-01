'use server';
import { createMockPaymentIntent, confirmMockPayment, createMockCheckoutSession } from './mock';
import { SITE_URL } from '@/lib/utils/constants';

const USE_MOCK = !process.env.STRIPE_SECRET_KEY;

export async function createPaymentIntent(amountILS: number) {
  const amountInAgorot = Math.round(amountILS * 100);
  if (USE_MOCK) return createMockPaymentIntent(amountInAgorot);

  const stripe = (await import('stripe')).default;
  const client = new stripe(process.env.STRIPE_SECRET_KEY!);
  return client.paymentIntents.create({
    amount: amountInAgorot,
    currency: 'ils',
    automatic_payment_methods: { enabled: true },
  });
}

export async function confirmPayment(paymentIntentId: string) {
  if (USE_MOCK) return confirmMockPayment(paymentIntentId);
  return { success: true, id: paymentIntentId };
}

export async function createCheckoutSession(orderId: string) {
  if (USE_MOCK) return createMockCheckoutSession(orderId, SITE_URL);
  // Real Stripe session creation would go here
  return createMockCheckoutSession(orderId, SITE_URL);
}
