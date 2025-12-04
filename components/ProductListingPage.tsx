import React, { useState, useMemo } from 'react';
import type { Product, CartItem } from '../types';
import { PaymentModal } from './PaymentModal';

interface ProductListingPageProps {
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  onNavigateHome: () => void;
  clearCart: () => void;
}

const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};

const Header: React.FC<{ onNavigateHome: () => void }> = ({ onNavigateHome }) => (
  <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-gray-200">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex-shrink-0">
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigateHome(); }} className="text-2xl font-bold text-gray-800">
            <span className="text-primary">Ready</span>Eat
          </a>
        </div>
        <div className="text-xl font-semibold text-gray-700">Product Listing</div>
      </div>
    </div>
  </header>
);

const ProductCard: React.FC<{ product: Product; onAddToCart: () => void }> = ({ product, onAddToCart }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden group transition-shadow hover:shadow-xl">
    <div className="relative">
      <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
    </div>
    <div className="p-4">
      <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
      <p className="text-sm text-gray-500 mt-1 h-10">{product.description}</p>
      <div className="flex justify-between items-center mt-4">
        <span className="text-xl font-bold text-gray-800">{formatRupiah(product.price)}</span>
        <button onClick={onAddToCart} className="bg-primary text-white px-4 py-2 rounded-full font-semibold hover:bg-orange-600 transition-colors flex items-center space-x-2">
          <PlusIcon className="w-5 h-5" />
          <span>Add</span>
        </button>
      </div>
    </div>
  </div>
);

interface CartSidebarProps {
  cart: CartItem[];
  onUpdateQuantity: (id: number, q: number) => void;
  onProceedToPayment: () => void;
  subtotal: number;
  shipping: number;
  total: number;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ cart, onUpdateQuantity, onProceedToPayment, subtotal, shipping, total }) => {
  return (
    <aside className="w-full lg:w-96 bg-gray-50 p-6 rounded-lg shadow-inner sticky top-24">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
        <CheckIcon className="w-6 h-6 mr-2 text-primary" /> Selected Products
      </h2>
      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map(item => (
            <div key={item.id} className="flex items-center space-x-4">
              <img src={item.imageUrl} alt={item.name} className="w-16 h-16 rounded-md object-cover" />
              <div className="flex-grow">
                <p className="font-semibold text-gray-700">{item.name}</p>
                <div className="flex items-center mt-1">
                  <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="text-gray-500 hover:text-gray-800 p-1 rounded-full bg-gray-200"><MinusIcon className="w-4 h-4" /></button>
                  <span className="px-3 font-semibold">{item.quantity}</span>
                  <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="text-gray-500 hover:text-gray-800 p-1 rounded-full bg-gray-200"><PlusIcon className="w-4 h-4" /></button>
                </div>
              </div>
              <p className="font-semibold text-gray-800">{formatRupiah(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>
      )}
      {cart.length > 0 && (
        <div className="mt-8 border-t pt-6 space-y-3 text-gray-600">
          <div className="flex justify-between"><span>Subtotal</span><span>{formatRupiah(subtotal)}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>{formatRupiah(shipping)}</span></div>
          <div className="flex justify-between font-bold text-lg text-gray-800"><span>Total</span><span>{formatRupiah(total)}</span></div>
          <button onClick={onProceedToPayment} className="w-full bg-dark text-white py-3 rounded-lg mt-4 font-semibold hover:bg-gray-800 transition-colors text-lg">
            Proceed to Payment
          </button>
        </div>
      )}
    </aside>
  );
};

export const ProductListingPage: React.FC<ProductListingPageProps> = ({ products, cart, addToCart, updateCartQuantity, onNavigateHome, clearCart }) => {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const { subtotal, shipping, total } = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal > 0 ? 15000 : 0;
    const total = subtotal + shipping;
    return { subtotal, shipping, total };
  }, [cart]);

  const handleConfirmPayment = () => {
    alert('Payment confirmed successfully!');
    clearCart();
    setIsPaymentModalOpen(false);
  };

  return (
    <>
      <Header onNavigateHome={onNavigateHome} />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="relative rounded-lg overflow-hidden mb-8 h-64">
           <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200" className="w-full h-full object-cover" />
           <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <h1 className="text-4xl font-extrabold text-white tracking-wider">Explore Our Delicious Selection</h1>
           </div>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="w-full">
            <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
               <div className="flex items-center space-x-2 rounded-full bg-gray-100 p-1">
                 <button className="px-4 py-1.5 rounded-full bg-white shadow text-primary font-semibold">All</button>
                 <button className="px-4 py-1.5 rounded-full text-gray-600 hover:bg-white/60">Popular</button>
                 <button className="px-4 py-1.5 rounded-full text-gray-600 hover:bg-white/60">Promo</button>
                 <button className="px-4 py-1.5 rounded-full text-gray-600 hover:bg-white/60">Newest</button>
               </div>
               <div>
                  <select className="border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>Sort by</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Name: A-Z</option>
                  </select>
               </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {products.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={() => addToCart(product)} />
              ))}
            </div>
          </div>
          
          <CartSidebar
            cart={cart}
            onUpdateQuantity={updateCartQuantity}
            onProceedToPayment={() => setIsPaymentModalOpen(true)}
            subtotal={subtotal}
            shipping={shipping}
            total={total}
          />
        </div>
      </main>
      <PaymentModal 
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onConfirm={handleConfirmPayment}
        totalAmount={total}
      />
    </>
  );
};

// SVG Icons
const PlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
);
const MinusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 12H6" /></svg>
);
const CheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
);