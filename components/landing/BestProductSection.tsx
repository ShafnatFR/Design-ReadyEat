import React from 'react';
import { Page } from '../../types';
import { products } from '../../constants';
import { formatRupiah } from '../../utils';

interface BestProductSectionProps {
    onNavigate: (page: Page, params?: any) => void;
}

const BestProductSection: React.FC<BestProductSectionProps> = ({onNavigate}) => (
    <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-12 text-gray-800">Best Product</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {products.slice(8, 16).map(product => (
                    <div key={product.id} className="bg-white rounded-lg shadow-md p-6 group text-center hover:shadow-xl transition-shadow flex flex-col items-center">
                        <img src={product.imageUrl} alt={product.name} className="w-40 h-40 object-cover mb-4 transform group-hover:scale-105 transition-transform" />
                        <h3 className="text-xl font-semibold text-gray-800 flex-grow">{product.name}</h3>
                        <p className="text-lg font-bold text-primary mt-2">{formatRupiah(product.price)}</p>
                    </div>
                ))}
            </div>
            <div className="mt-12"><button onClick={() => onNavigate('listing')} className="bg-secondary text-gray-900 px-8 py-3 rounded-md text-lg font-bold hover:bg-amber-500 transition-colors shadow-md">Load More</button></div>
        </div>
    </section>
);

export default BestProductSection;