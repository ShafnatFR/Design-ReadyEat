
export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  imageUrl: string;
  category: 'Snack' | 'Meal' | 'Drink' | 'Dessert' | 'Kit';
}

export interface CartItem extends Product {
  quantity: number;
}

export type Page = 'landing' | 'listing' | 'login' | 'register' | 'forgotPassword';