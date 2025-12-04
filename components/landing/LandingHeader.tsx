import React from 'react';
import { Page } from '../../types';
import Logo from '../common/Logo';

interface LandingHeaderProps {
    onNavigate: (page: Page, params?: any) => void;
}

const LandingHeader: React.FC<LandingHeaderProps> = ({ onNavigate }) => (
  <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-20">
        <Logo onNavigate={onNavigate} />
        <nav className="hidden md:flex md:space-x-8">
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('landing'); }} className="text-gray-600 hover:text-primary transition-colors">Home</a>
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('listing'); }} className="text-gray-600 hover:text-primary transition-colors">Shop</a>
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('aboutUs'); }} className="text-gray-600 hover:text-primary transition-colors">About Us</a>
          <a href="#" className="text-gray-600 hover:text-primary transition-colors">Blog</a>
        </nav>
        <div>
          <button onClick={() => onNavigate('login')} className="hidden sm:inline-block bg-secondary text-dark-text font-semibold px-5 py-2 rounded-md hover:bg-amber-500 transition-colors">SIGN IN</button>
        </div>
      </div>
    </div>
  </header>
);

export default LandingHeader;