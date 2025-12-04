import React from 'react';
import { Page, Product } from '../../types';

interface CategoriesSectionProps {
    onNavigate: (page: Page, params: { category: Product['category'] }) => void;
}

const CategoriesSection: React.FC<CategoriesSectionProps> = ({ onNavigate }) => {
    const categories = [
        { name: 'Meals', image: 'https://images.unsplash.com/photo-1543339308-43e59d6b70a6?q=80&w=800', category: 'Meal' as const },
        { name: 'Snacks', image: 'https://images.unsplash.com/photo-1519915028121-7d3463d9e052?q=80&w=800', category: 'Snack' as const },
        { name: 'Drinks', image: 'https://images.unsplash.com/photo-1551024709-8f237c20454d?q=80&w=800', category: 'Drink' as const },
    ];
    return (
        <section className="bg-white py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-800">Our Categories</h2>
                    <p className="text-gray-500 mt-2">Find what you're looking for.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {categories.map((cat) => (
                        <div 
                            key={cat.name} 
                            onClick={() => onNavigate('listing', { category: cat.category })} 
                            className="bg-white rounded-lg overflow-hidden shadow-lg cursor-pointer group p-4 text-center border-2 border-transparent hover:border-primary hover:shadow-xl transition-all duration-300"
                        >
                            <img src={cat.image} alt={cat.name} className="w-full h-56 object-cover rounded-md group-hover:scale-105 transition-transform duration-300" />
                            <h3 className="text-gray-800 text-xl font-bold mt-4">{cat.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CategoriesSection;