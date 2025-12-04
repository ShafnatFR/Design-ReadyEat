import React, { useState, useMemo, useEffect } from 'react';
import { Product, CartItem, Page } from '../../types';
import ListingHeader from './ListingHeader';
import ProductCard from './ProductCard';
import CartSidebar from './CartSidebar';
import PaymentModal from '../shared/PaymentModal';
import ProductFilters from './ProductFilters';

interface ProductListingPageProps {
    products: Product[];
    cart: CartItem[];
    addToCart: (product: Product) => void;
    updateCartQuantity: (productId: number, quantity: number) => void;
    onNavigate: (page: Page, params?: any) => void;
    clearCart: () => void;
    initialCategory: Product['category'] | 'All';
}

const ProductListingPage: React.FC<ProductListingPageProps> = ({ products, cart, addToCart, updateCartQuantity, onNavigate, clearCart, initialCategory }) => {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  
  // State for filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Product['category'] | 'All'>(initialCategory);
  
  const categories = useMemo(() => ['All' as const, ...Array.from(new Set(products.map(p => p.category)))], [products]);
  const maxPrice = useMemo(() => products.length > 0 ? Math.ceil(Math.max(...products.map(p => p.price)) / 1000) * 1000 : 100000, [products]);
  
  const [priceRange, setPriceRange] = useState<[number, number]>([0, maxPrice]);
  const [showAvailableOnly, setShowAvailableOnly] = useState(true);

  // Update price range max value when maxPrice changes
  useEffect(() => {
    setPriceRange([0, maxPrice]);
  }, [maxPrice]);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);
  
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

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const isAvailable = !showAvailableOnly || product.isAvailable;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const isInPriceRange = product.price >= priceRange[0] && product.price <= priceRange[1];

      return isAvailable && matchesSearch && matchesCategory && isInPriceRange;
    });
  }, [products, searchQuery, selectedCategory, priceRange, showAvailableOnly]);

  return (
    <>
      <ListingHeader onNavigate={onNavigate} />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="relative rounded-lg overflow-hidden mb-8 h-64">
           <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200" alt="Food banner" className="w-full h-full object-cover" />
           <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center"><h1 className="text-4xl font-extrabold text-white tracking-wider">Explore Our Delicious Selection</h1></div>
        </div>
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="w-full">
            <ProductFilters
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              maxPrice={maxPrice}
              showAvailableOnly={showAvailableOnly}
              setShowAvailableOnly={setShowAvailableOnly}
              categories={categories}
            />

            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} onAddToCart={() => addToCart(product)} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-white rounded-lg shadow-md">
                    <h3 className="text-2xl font-semibold text-gray-700">No products found</h3>
                    <p className="text-gray-500 mt-2">Try adjusting your search or filter criteria.</p>
                </div>
            )}
          </div>
          <CartSidebar cart={cart} onUpdateQuantity={updateCartQuantity} onProceedToPayment={() => setIsPaymentModalOpen(true)} subtotal={subtotal} shipping={shipping} total={total}/>
        </div>
      </main>
      <PaymentModal isOpen={isPaymentModalOpen} onClose={() => setIsPaymentModalOpen(false)} onConfirm={handleConfirmPayment} totalAmount={total}/>
    </>
  );
};

export default ProductListingPage;