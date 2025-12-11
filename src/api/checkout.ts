import { http } from './http';

export interface Order {
  id: string;
  productId: string;
  status: 'pending' | 'paid' | 'failed';
  paymentMethod?: 'card' | 'crypto';
  product?: {
    id: string;
    name: string;
    price: number;
    image?: string;
  };
}

export interface CreateOrderRequest {
  productId: string;
}

export interface PaymentRequest {
  orderId: string;
}

export const checkoutApi = {
  createOrder: async (productId: string): Promise<Order> => {
    const response = await http.post<Order>('/checkout/create', { productId });
    return response.data;
  },
  
  payWithCard: async (orderId: string): Promise<Order> => {
    const response = await http.post<Order>('/checkout/pay/card', { orderId });
    return response.data;
  },
  
  payWithCrypto: async (orderId: string): Promise<Order> => {
    const response = await http.post<Order>('/checkout/pay/crypto', { orderId });
    return response.data;
  },
  
  getOrder: async (orderId: string): Promise<Order> => {
    const response = await http.get<Order>(`/order/${orderId}`);
    return response.data;
  },
};

