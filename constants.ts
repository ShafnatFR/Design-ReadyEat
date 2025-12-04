import { Product, Order } from './types';
import { getTomorrowDateString } from './utils';

export const products: Product[] = [
  { id: 1, name: 'Gourmet Cheese Platter', description: 'A curated selection of artisanal cheeses, fruits, and nuts.', price: 24500, imageUrl: 'https://images.unsplash.com/photo-1626379245440-a6883a852a3a?q=80&w=800', category: 'Snack', dailyQuota: 50, isAvailable: true },
  { id: 2, name: 'Organic Fruit Basket', description: 'A delightful assortment of fresh, seasonal organic fruits.', price: 18000, imageUrl: 'https://images.unsplash.com/photo-1593280432433-64ad6a4392a8?q=80&w=800', category: 'Snack', dailyQuota: 80, isAvailable: true },
  { id: 3, name: 'Artisan Bread Assortment', description: 'Freshly baked artisan breads with a crispy crust.', price: 15000, imageUrl: 'https://images.unsplash.com/photo-1534352772702-7a58451c28a8?q=80&w=800', category: 'Snack', dailyQuota: 100, isAvailable: true },
  { id: 4, name: 'Deluxe Seafood Paella', description: 'Generous seafood paella featuring saffron-infused rice.', price: 25000, imageUrl: 'https://images.unsplash.com/photo-1626075983344-9f70a1a8c3d7?q=80&w=800', category: 'Meal', dailyQuota: 100, isAvailable: true },
  { id: 5, name: 'Vegan Power Bowl', description: 'A healthy and delicious bowl with quinoa and roasted vegetables.', price: 22000, imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800', category: 'Meal', dailyQuota: 120, isAvailable: true },
  { id: 6, name: 'Spicy Kimchi Jar', description: 'Authentically fermented, perfect for a spicy kick to any meal.', price: 12500, imageUrl: 'https://images.unsplash.com/photo-1582450871972-ab69c4405391?q=80&w=800', category: 'Snack', dailyQuota: 70, isAvailable: true },
  { id: 7, name: 'Craft Beer Selection', description: 'A curated selection of the finest local craft beers.', price: 23000, imageUrl: 'https://images.unsplash.com/photo-1584225010359-ac4183188599?q=80&w=800', category: 'Drink', dailyQuota: 60, isAvailable: true },
  { id: 8, name: 'Homemade Pasta Kit', description: 'Everything you need for a gourmet pasta night at home.', price: 24000, imageUrl: 'https://images.unsplash.com/photo-1598866594240-a7df3a0c8b28?q=80&w=800', category: 'Kit', dailyQuota: 40, isAvailable: true },
  { id: 9, name: 'Spicy Beef Ramen', price: 23500, imageUrl: 'https://images.unsplash.com/photo-1612874421979-5ab803a31980?q=80&w=800', category: 'Meal', dailyQuota: 150, isAvailable: true },
  { id: 10, name: 'Classic Margherita Pizza', price: 22500, imageUrl: 'https://images.unsplash.com/photo-1598021680133-eb3a7fb159b3?q=80&w=800', category: 'Meal', dailyQuota: 100, isAvailable: true },
  { id: 11, name: 'Gourmet Cheeseburger', price: 21000, imageUrl: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=800', category: 'Meal', dailyQuota: 200, isAvailable: true },
  { id: 12, name: 'Fresh Salmon Platter', price: 24800, imageUrl: 'https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=800', category: 'Meal', dailyQuota: 80, isAvailable: true },
  { id: 13, name: 'Chicken Alfredo Pasta', price: 22000, imageUrl: 'https://images.unsplash.com/photo-1588013273468-4170b2b7aafa?q=80&w=800', category: 'Meal', dailyQuota: 120, isAvailable: true },
  { id: 14, name: 'Mango Sticky Rice', price: 18500, imageUrl: 'https://images.unsplash.com/photo-1628840618239-a1130a0301e7?q=80&w=800', category: 'Dessert', dailyQuota: 90, isAvailable: true },
  { id: 15, name: 'Homemade Lemonade', price: 11000, imageUrl: 'https://images.unsplash.com/photo-1621263764928-df1444c53853?q=80&w=800', category: 'Drink', dailyQuota: 300, isAvailable: true },
  { id: 17, name: 'Chocolate Lava Cake', description: 'Warm, gooey chocolate cake with a molten center.', price: 19000, imageUrl: 'https://images.unsplash.com/photo-1542826438-643292d59490?q=80&w=800', category: 'Dessert', dailyQuota: 75, isAvailable: true },
  { id: 18, name: 'Fresh Orange Juice', description: 'Cold-pressed juice made from fresh, ripe oranges.', price: 10500, imageUrl: 'https://images.unsplash.com/photo-1613482146955-c103a45c9a72?q=80&w=800', category: 'Drink', dailyQuota: 300, isAvailable: true },
  { id: 19, name: 'Avocado Toast', description: 'Smashed avocado on toasted sourdough with chili flakes.', price: 17500, imageUrl: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=800', category: 'Snack', dailyQuota: 100, isAvailable: true },
  { id: 20, name: 'Sushi Platter', description: 'A beautiful assortment of fresh nigiri and maki rolls.', price: 24900, imageUrl: 'https://images.unsplash.com/photo-1592891398335-d25c7a421636?q=80&w=800', category: 'Meal', dailyQuota: 60, isAvailable: true },
  { id: 21, name: 'DIY Taco Kit', description: 'Build your own tacos with seasoned meat, fresh toppings, and tortillas.', price: 23000, imageUrl: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?q=80&w=800', category: 'Kit', dailyQuota: 50, isAvailable: true },
];

export const mockOrders: Order[] = [
    { id: 'ORD-001', customerName: 'Budi Santoso', customerPhone: '6281234567890', items: [{ productId: 4, quantity: 2 }, { productId: 15, quantity: 2 }], totalAmount: 72000, status: 'Pending Verification', pickupDate: getTomorrowDateString(), paymentProofUrl: 'https://i.imgur.com/g2y3v2z.jpeg', isPaid: false },
    { id: 'ORD-002', customerName: 'Citra Lestari', customerPhone: '6281234567891', items: [{ productId: 10, quantity: 1 }], totalAmount: 22500, status: 'Pending Verification', pickupDate: getTomorrowDateString(), paymentProofUrl: 'https://i.imgur.com/3h03aC6.jpeg', isPaid: false },
    { id: 'ORD-003', customerName: 'Agus Wijaya', customerPhone: '6281234567892', items: [{ productId: 5, quantity: 1 }, { productId: 18, quantity: 1 }], totalAmount: 32500, status: 'Preparing', pickupDate: getTomorrowDateString(), isPaid: true },
    { id: 'ORD-004', customerName: 'Dewi Anggraini', customerPhone: '6281234567893', items: [{ productId: 9, quantity: 3 }], totalAmount: 70500, status: 'Ready for Pickup', pickupDate: new Date().toISOString().split('T')[0], isPaid: true },
    { id: 'ORD-005', customerName: 'Eko Prasetyo', customerPhone: '6281234567894', items: [{ productId: 11, quantity: 5 }], totalAmount: 105000, status: 'Preparing', pickupDate: getTomorrowDateString(), isPaid: true },
    { id: 'ORD-006', customerName: 'Fitri Handayani', customerPhone: '6281234567895', items: [{ productId: 20, quantity: 1 }, { productId: 7, quantity: 1 }], totalAmount: 47900, status: 'Completed', pickupDate: new Date(Date.now() - 86400000).toISOString().split('T')[0], isPaid: true },
    { id: 'ORD-007', customerName: 'Gilang Ramadhan', customerPhone: '6281234567896', items: [{ productId: 4, quantity: 1 }], totalAmount: 25000, status: 'Pending Verification', pickupDate: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0], paymentProofUrl: 'https://i.imgur.com/g2y3v2z.jpeg', isPaid: false },
    { id: 'ORD-008', customerName: 'Hesti Purwanti', customerPhone: '6281234567897', items: [{ productId: 17, quantity: 2 }, { productId: 18, quantity: 2 }], totalAmount: 59000, status: 'Preparing', pickupDate: getTomorrowDateString(), isPaid: true },
    { id: 'ORD-009', customerName: 'Indra Gunawan', customerPhone: '6281234567898', items: [{ productId: 1, quantity: 1 }], totalAmount: 24500, status: 'Pending Verification', pickupDate: getTomorrowDateString(), paymentProofUrl: 'https://i.imgur.com/3h03aC6.jpeg', isPaid: false },
    { id: 'ORD-010', customerName: 'Joko Susilo', customerPhone: '6281234567899', items: [{ productId: 21, quantity: 2 }], totalAmount: 46000, status: 'Pending Verification', pickupDate: getTomorrowDateString(), paymentProofUrl: 'https://i.imgur.com/g2y3v2z.jpeg', isPaid: false },
    { id: 'ORD-011', customerName: 'Shafira Nuryanti', customerPhone: '6281234567888', items: [{ productId: 12, quantity: 1 }, { productId: 15, quantity: 1 }], totalAmount: 35800, status: 'Ready for Pickup', pickupDate: new Date().toISOString().split('T')[0], isPaid: true },
    { id: 'ORD-012', customerName: 'Rian Ardianto', customerPhone: '6281234567887', items: [{ productId: 13, quantity: 2 }], totalAmount: 44000, status: 'Ready for Pickup', pickupDate: new Date().toISOString().split('T')[0], isPaid: false },
];

export const heroProduct: Product = {
    id: 16,
    name: 'Grilled Fish',
    description: 'A well-abstracted restaurant description should include a clear and concise overview of your establishment.',
    price: 25000,
    imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800',
    category: 'Meal',
    dailyQuota: 100,
    isAvailable: true
};