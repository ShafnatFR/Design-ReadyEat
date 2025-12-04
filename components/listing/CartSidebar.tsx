import React from 'react';
import { CartItem } from '../../types';
import { formatRupiah } from '../../utils';
import { CheckIcon, MinusIcon, PlusIcon } from '../common/Icons';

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
      <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center"><CheckIcon className="w-6 h-6 mr-2 text-primary" /> Selected Products</h2>
      {cart.length === 0 ? (<p className="text-gray-500">Your cart is empty.</p>) : (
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
          <button onClick={onProceedToPayment} className="w-full bg-dark-text text-white py-3 rounded-lg mt-4 font-semibold hover:bg-gray-800 transition-colors text-lg">Proceed to Payment</button>
        </div>
      )}
    </aside>
  );
};

export default CartSidebar;