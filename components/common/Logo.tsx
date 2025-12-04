import React from 'react';
import { Page } from '../../types';

interface LogoProps {
    onNavigate: (page: Page, params?: any) => void;
}

const Logo: React.FC<LogoProps> = ({ onNavigate }) => (
    <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('landing'); }} className="flex items-center space-x-2">
        <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20l-5-5-5 5m0-16l5 5 5-5"></path></svg>
        </div>
        <span className="text-2xl font-bold text-gray-800">ReadyEat</span>
    </a>
);

export default Logo;