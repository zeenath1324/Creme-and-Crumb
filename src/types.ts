export type ProductCategory = 
  | 'all'
  | 'viennoiserie'
  | 'sourdough'
  | 'cakes'
  | 'savory'
  | 'coffee';

export interface Product {
  id: string;
  name: string;
  frenchName?: string;
  category: ProductCategory;
  price: number;
  description: string;
  ingredients: string[];
  allergens: string[];
  image: string;
  featured?: boolean;
  bakingNotes: string;
  isDailySpecial?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  notes?: string;
}

export interface OrderDetails {
  orderId: string;
  customerName: string;
  phone: string;
  email: string;
  fulfillmentType: 'pickup' | 'delivery';
  address?: string;
  timeSlot: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  createdAt: string;
}
