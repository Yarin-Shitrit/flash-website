export interface MockPaymentIntent {
  id: string;
  clientSecret: string;
  status: 'requires_payment_method' | 'succeeded';
  amount: number;
  currency: string;
}

export interface MockCheckoutSession {
  id: string;
  url: string;
  status: 'open' | 'complete';
}

let mockCounter = 1000;

export async function createMockPaymentIntent(amountInAgorot: number): Promise<MockPaymentIntent> {
  await new Promise((r) => setTimeout(r, 300));
  return {
    id: `mock_pi_${++mockCounter}`,
    clientSecret: `mock_pi_${mockCounter}_secret_mock`,
    status: 'requires_payment_method',
    amount: amountInAgorot,
    currency: 'ils',
  };
}

export async function confirmMockPayment(paymentIntentId: string): Promise<{ success: boolean; id: string }> {
  await new Promise((r) => setTimeout(r, 500));
  return { success: true, id: paymentIntentId };
}

export async function createMockCheckoutSession(orderId: string, siteUrl: string): Promise<MockCheckoutSession> {
  await new Promise((r) => setTimeout(r, 200));
  return {
    id: `mock_cs_${++mockCounter}`,
    url: `${siteUrl}/checkout/success?session_id=mock_cs_${mockCounter}&order_id=${orderId}&mock=true`,
    status: 'open',
  };
}
