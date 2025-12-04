import React, { useState, useCallback } from 'react';
import { Page, Product, CartItem } from './types';
import { products as initialProducts } from './constants';
import LandingPage from './components/landing/LandingPage';
import ProductListingPage from './components/listing/ProductListingPage';
import AboutUsPage from './components/about/AboutUsPage';
import AdminPage from './components/admin/AdminPage';
import LoginPage from './components/auth/LoginPage';
import RegisterPage from './components/auth/RegisterPage';
import ForgotPasswordPage from './components/auth/ForgotPasswordPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [productList, setProductList] = useState<Product[]>(initialProducts);
  const [initialCategory, setInitialCategory] = useState<Product['category'] | 'All'>('All');

  const handleNavigate = (page: Page, params?: { category: Product['category'] }) => {
    if (page === 'listing' && params?.category) {
      setInitialCategory(params.category);
    } else {
      setInitialCategory('All');
    }
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const addToCart = useCallback((product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  }, []);

  const updateCartQuantity = useCallback((productId: number, quantity: number) => {
    setCart((prevCart) => {
      if (quantity <= 0) {
        return prevCart.filter((item) => item.id !== productId);
      }
      return prevCart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      );
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleProductUpdate = (updatedProduct: Product) => {
    setProductList(prevList =>
      prevList.map(p => p.id === updatedProduct.id ? updatedProduct : p)
    );
  };

  const handleProductAdd = (newProduct: Omit<Product, 'id'>) => {
    setProductList(prevList => [
      ...prevList,
      { ...newProduct, id: Date.now() } // Simple ID generation
    ]);
  };

  const handleProductDelete = (productId: number) => {
    setProductList(prevList => prevList.filter(p => p.id !== productId));
  };


  const renderPage = () => {
    switch (currentPage) {
      case 'listing':
        return (
          <ProductListingPage 
            products={productList}
            cart={cart}
            addToCart={addToCart}
            updateCartQuantity={updateCartQuantity}
            onNavigate={handleNavigate}
            clearCart={clearCart}
            initialCategory={initialCategory}
          />
        );
      case 'aboutUs':
          return <AboutUsPage onNavigate={handleNavigate} />;
      case 'admin':
          return <AdminPage 
            onNavigate={handleNavigate}
            products={productList}
            onProductAdd={handleProductAdd}
            onProductUpdate={handleProductUpdate}
            onProductDelete={handleProductDelete}
          />;
      case 'login':
        return <LoginPage onNavigate={handleNavigate} />;
      case 'register':
        return <RegisterPage onNavigate={handleNavigate} />;
      case 'forgotPassword':
        return <ForgotPasswordPage onNavigate={handleNavigate} />;
      case 'landing':
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="bg-white font-sans min-h-screen">
      {renderPage()}
    </div>
  );
};

export default App;