import React from 'react';
import { products, heroProduct } from '../constants';

interface LandingPageProps {
  onNavigateToListing: () => void;
  onNavigateToAuth: () => void;
}

const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};

const Logo: React.FC = () => (
    <a href="#" className="flex items-center space-x-2">
        <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20l-5-5-5 5m0-16l5 5 5-5"></path></svg>
        </div>
        <span className="text-2xl font-bold text-gray-800">ReadyEat</span>
    </a>
);

const Header: React.FC<{ onNavigateToListing: () => void; onNavigateToAuth: () => void; }> = ({ onNavigateToListing, onNavigateToAuth }) => (
  <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-20">
        <Logo />
        <nav className="hidden md:flex md:space-x-8">
          <a href="#" className="text-gray-600 hover:text-primary transition-colors">Home</a>
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToListing(); }} className="text-gray-600 hover:text-primary transition-colors">Shop</a>
          <a href="#" className="text-gray-600 hover:text-primary transition-colors">About Us</a>
          <a href="#" className="text-gray-600 hover:text-primary transition-colors">Blog</a>
        </nav>
        <div>
          <button onClick={onNavigateToAuth} className="hidden sm:inline-block bg-secondary text-dark font-semibold px-5 py-2 rounded-md hover:bg-amber-500 transition-colors">
            SIGN IN
          </button>
        </div>
      </div>
    </div>
  </header>
);

const HeroSection: React.FC<{ onNavigate: () => void }> = ({ onNavigate }) => (
    <section className="bg-primary pt-8 pb-20 text-white rounded-br-[80px] overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6 md:text-left text-center">
                    <h1 className="text-5xl md:text-6xl font-light leading-tight">
                        Delicious Every <br /> <span className="font-extrabold">FOOD</span> bite
                    </h1>
                    <p className="text-orange-100 text-lg max-w-md mx-auto md:mx-0">
                        {heroProduct.description}
                    </p>
                    <div className="flex items-baseline space-x-4 justify-center md:justify-start">
                        <span className="text-5xl font-bold">{formatRupiah(heroProduct.price)}</span>
                    </div>
                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                        <button onClick={onNavigate} className="bg-secondary text-dark px-8 py-3 rounded-md text-lg font-bold hover:bg-amber-300 transition-transform hover:scale-105 shadow-lg">
                            ORDER NOW
                        </button>
                        <div className="bg-white/30 backdrop-blur-sm p-3 rounded-xl shadow-lg flex items-center space-x-3">
                            <img src={heroProduct.imageUrl} alt={heroProduct.name} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                            <div>
                                <h4 className="font-bold text-white">{heroProduct.name}</h4>
                                <p className="text-xs text-orange-100 truncate w-32">{heroProduct.description}</p>
                                <span className="text-sm font-bold text-secondary">{formatRupiah(heroProduct.price)}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="hidden md:flex justify-center items-center">
                    <img src={heroProduct.imageUrl} alt={heroProduct.name} className="w-full max-w-md rounded-full object-cover shadow-2xl" />
                </div>
            </div>
        </div>
    </section>
);


const CategoriesSection: React.FC = () => {
    const categories = [
        { name: 'Daily Catering', image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=800' },
        { name: 'Ready Meals', image: 'https://images.unsplash.com/photo-1543339308-43e59d6b70a6?q=80&w=800' },
        { name: 'Take Away', image: 'https://images.unsplash.com/photo-1588611914238-601445778a48?q=80&w=800' },
    ];
    return (
        <section className="bg-white py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {categories.map((cat, index) => (
                        <div key={cat.name} className={`bg-white rounded-lg overflow-hidden shadow-lg cursor-pointer group p-4 text-center border-2 ${index === 0 ? 'border-primary' : 'border-transparent'}`}>
                            <img src={cat.image} alt={cat.name} className="w-full h-56 object-cover rounded-md group-hover:scale-105 transition-transform duration-300" />
                            <h3 className="text-gray-800 text-xl font-bold mt-4">{cat.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const BestProductSection: React.FC<{onNavigateToListing: () => void}> = ({onNavigateToListing}) => (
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
            <div className="mt-12">
                <button onClick={onNavigateToListing} className="bg-secondary text-dark px-8 py-3 rounded-md text-lg font-bold hover:bg-amber-500 transition-colors shadow-md">
                    Load More
                </button>
            </div>
        </div>
    </section>
);

const Footer: React.FC = () => (
    <footer className="bg-white">
        <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                 <div className="col-span-2 md:col-span-1">
                    <Logo/>
                 </div>
                 <div>
                    <h4 className="font-semibold text-gray-700 mb-3">Company</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-gray-500 hover:text-primary">About Us</a></li>
                        <li><a href="#" className="text-gray-500 hover:text-primary">Careers</a></li>
                        <li><a href="#" className="text-gray-500 hover:text-primary">News</a></li>
                    </ul>
                 </div>
                 <div>
                    <h4 className="font-semibold text-gray-700 mb-3">Products & Services</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-gray-500 hover:text-primary">Products</a></li>
                        <li><a href="#" className="text-gray-500 hover:text-primary">Integrations</a></li>
                    </ul>
                 </div>
                 <div>
                    <h4 className="font-semibold text-gray-700 mb-3">Support</h4>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-gray-500 hover:text-primary">Help center</a></li>
                        <li><a href="#" className="text-gray-500 hover:text-primary">Contact us</a></li>
                        <li><a href="#" className="text-gray-500 hover:text-primary">API Status</a></li>
                    </ul>
                 </div>
                 <div>
                    <h4 className="font-semibold text-gray-700 mb-3">Connect With Us</h4>
                    <div className="flex space-x-4">
                        <a href="#"><FacebookIcon className="w-6 h-6 text-gray-500 hover:text-primary" /></a>
                        <a href="#"><TwitterIcon className="w-6 h-6 text-gray-500 hover:text-primary" /></a>
                        <a href="#"><InstagramIcon className="w-6 h-6 text-gray-500 hover:text-primary" /></a>
                    </div>
                 </div>
            </div>
            <div className="border-t border-gray-200 mt-8 pt-6 text-center">
                 <p className="text-gray-500 text-sm">&copy;2023, ReadyEat. All rights reserved.</p>
            </div>
        </div>
    </footer>
);

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigateToListing, onNavigateToAuth }) => {
  return (
    <>
      <Header onNavigateToListing={onNavigateToListing} onNavigateToAuth={onNavigateToAuth} />
      <main>
        <HeroSection onNavigate={onNavigateToListing} />
        <CategoriesSection />
        <BestProductSection onNavigateToListing={onNavigateToListing}/>
      </main>
      <Footer />
    </>
  );
};


// SVG Icons
const StarIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg fill="currentColor" viewBox="0 0 20 20" {...props}><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
);
const FacebookIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg fill="currentColor" viewBox="0 0 24 24" {...props}><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v7.028C18.343 21.128 22 16.991 22 12z" /></svg>
);
const TwitterIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg fill="currentColor" viewBox="0 0 24 24" {...props}><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
);
const InstagramIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg fill="currentColor" viewBox="0 0 24 24" {...props}><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.012 3.584-.07 4.85c-.148 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.012-3.584.07-4.85c.148-3.225 1.664 4.771 4.919-4.919 1.266-.058 1.644-.07 4.85-.07zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98C23.986 15.667 24 15.259 24 12s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z" /></svg>
);