import { http } from './http';

export interface Product {
  id: string;
  name: string;
  price: number;
  image?: string;
  description?: string;
}

export const productsApi = {
  getAll: async (): Promise<Product[]> => {
    const response = await http.get<Product[]>('/products');
    return response.data;
  },
};

