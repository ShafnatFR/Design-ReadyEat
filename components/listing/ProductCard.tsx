import React from 'react';
import { Product } from '../../types';
import { formatRupiah } from '../../utils';
import { PlusIcon } from '../common/Icons';

interface ProductCardProps {
    product: Product;
    onAddToCart: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden group transition-shadow hover:shadow-xl">
    <div className="relative"><img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" /></div>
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

export default ProductCard;
