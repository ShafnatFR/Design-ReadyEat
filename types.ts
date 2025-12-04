export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  imageUrl: string;
  category: 'Snack' | 'Meal' | 'Drink' | 'Dessert' | 'Kit';
  dailyQuota: number;
  isAvailable: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export type OrderStatus = 'Pending Verification' | 'Preparing' | 'Ready for Pickup' | 'Completed' | 'Rejected';

export interface OrderItem {
    productId: number;
    quantity: number;
}

export interface Order {
    id: string;
    customerName: string;
    customerPhone: string;
    items: OrderItem[];
    totalAmount: number;
    status: OrderStatus;
    paymentProofUrl?: string;
    pickupDate: string;
    adminNotes?: string;
    isPaid: boolean;
}

export type Page = 'landing' | 'listing' | 'login' | 'register' | 'forgotPassword' | 'aboutUs' | 'admin';