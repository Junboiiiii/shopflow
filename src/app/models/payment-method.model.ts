export interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  type: 'online' | 'card' | 'credit' | 'digital';
}