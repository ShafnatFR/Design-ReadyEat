import React from 'react';
import { Page } from '../../types';

interface AdminHeaderProps {
    onNavigate: (page: Page, params?: any) => void;
}

const AdminHeader: React.FC<AdminHeaderProps> = ({ onNavigate }) => (
    <header className="bg-white border-b border-gray-200 print:hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
                <h1 className="text-xl font-bold text-dark-text">Admin Panel</h1>
                <nav className="flex space-x-4">
                    <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('landing'); }} className="text-dark-text hover:text-primary">Exit to Site</a>
                    <button className="text-dark-text hover:text-primary">Logout</button>
                </nav>
            </div>
        </div>
    </header>
);

export default AdminHeader;