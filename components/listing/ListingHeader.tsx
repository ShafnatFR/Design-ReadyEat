import React from 'react';
import { Page } from '../../types';

interface ListingHeaderProps {
    onNavigate: (page: Page, params?: any) => void;
}

const ListingHeader: React.FC<ListingHeaderProps> = ({ onNavigate }) => (
  <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-gray-200">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex-shrink-0">
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('landing'); }} className="text-2xl font-bold text-gray-800">
            <span className="text-primary">Ready</span>Eat
          </a>
        </div>
        <div className="text-xl font-semibold text-gray-700">Product Listing</div>
         <nav className="flex space-x-6">
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('landing'); }} className="text-gray-600 hover:text-primary transition-colors">Home</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('aboutUs'); }} className="text-gray-600 hover:text-primary transition-colors">About Us</a>
        </nav>
      </div>
    </div>
  </header>
);

export default ListingHeader;