import React from 'react';
import { Page } from '../../types';
import { FacebookIcon, InstagramIcon, TwitterIcon } from './Icons';
import Logo from './Logo';

interface FooterProps {
    onNavigate: (page: Page, params?: any) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => (
    <footer className="bg-white">
        <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
                 <div className="col-span-2 md:col-span-1"><Logo onNavigate={onNavigate}/></div>
                 <div>
                    <h4 className="font-semibold text-gray-700 mb-3">Company</h4>
                    <ul className="space-y-2">
                        <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('aboutUs'); }} className="text-gray-500 hover:text-primary">About Us</a></li>
                        <li><a href="#" className="text-gray-500 hover:text-primary">Careers</a></li>
                        <li><a href="#" className="text-gray-500 hover:text-primary">News</a></li>
                    </ul>
                 </div>
                 <div>
                    <h4 className="font-semibold text-gray-700 mb-3">Products & Services</h4>
                    <ul className="space-y-2">
                        <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('listing'); }} className="text-gray-500 hover:text-primary">Products</a></li>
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
                    <h4 className="font-semibold text-gray-700 mb-3">Admin</h4>
                     <ul className="space-y-2">
                        <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('admin'); }} className="text-gray-500 hover:text-primary">Admin Panel</a></li>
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
            <div className="border-t border-gray-200 mt-8 pt-6 text-center"><p className="text-gray-500 text-sm">&copy;2023, ReadyEat. All rights reserved.</p></div>
        </div>
    </footer>
);

export default Footer;