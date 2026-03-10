export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
}

export type ViewMode = 'shop' | 'admin';
export type AuthMode = 'login' | 'signup' | 'verify';
