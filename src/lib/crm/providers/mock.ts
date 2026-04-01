import type { CRMProvider, ContactFormData } from '../types';
import type { User } from '@/types/user';
import type { Order } from '@/types/order';
import type { CartItem } from '@/types/cart';

export const mockCRMProvider: CRMProvider = {
  async onCustomerCreated(user) {
    console.log('[CRM:mock] Customer created:', user.email);
  },
  async onCustomerUpdated(user, changes) {
    console.log('[CRM:mock] Customer updated:', user.email, changes);
  },
  async onOrderPlaced(order, customer) {
    console.log('[CRM:mock] Order placed:', order.orderNumber, 'total:', order.total, 'customer:', customer?.email);
  },
  async onOrderStatusChanged(order, oldStatus, newStatus) {
    console.log('[CRM:mock] Order status:', order.orderNumber, oldStatus, '->', newStatus);
  },
  async onCartAbandoned(cart, customer) {
    console.log('[CRM:mock] Cart abandoned:', cart.length, 'items', customer?.email ?? '(guest)');
  },
  async onContactFormSubmitted(data: ContactFormData) {
    console.log('[CRM:mock] Contact form:', data.email, data.message.slice(0, 50));
  },
};
