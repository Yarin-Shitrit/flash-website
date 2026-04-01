import type { User } from '@/types/user';
import type { Order } from '@/types/order';
import type { CartItem } from '@/types/cart';

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

export interface CRMProvider {
  onCustomerCreated(user: User): Promise<void>;
  onCustomerUpdated(user: User, changes: Partial<User>): Promise<void>;
  onOrderPlaced(order: Order, customer?: User): Promise<void>;
  onOrderStatusChanged(order: Order, oldStatus: string, newStatus: string): Promise<void>;
  onCartAbandoned?(cart: CartItem[], customer?: User): Promise<void>;
  onContactFormSubmitted?(data: ContactFormData): Promise<void>;
}
