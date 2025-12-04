import React from 'react';
import { Page } from '../../types';

interface AuthLayoutProps {
    children: React.ReactNode;
    title: string;
    onNavigate: (page: Page, params?: any) => void;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title, onNavigate }) => (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8">
         <div className="absolute inset-0 z-0">
            <div className="absolute top-0 right-0 h-48 w-48 bg-primary rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 h-48 w-48 bg-secondary rounded-full opacity-20 blur-3xl"></div>
        </div>
        <div className="sm:mx-auto sm:w-full sm:max-w-md z-10">
             <a href="#" onClick={(e) => {e.preventDefault(); onNavigate('landing')}} className="flex items-center justify-center space-x-2">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20l-5-5-5 5m0-16l5 5 5-5"></path></svg>
                </div>
                <span className="text-3xl font-bold text-gray-800">ReadyEat</span>
            </a>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-dark-text">
                {title}
            </h2>
        </div>
        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10">
            <div className="bg-white py-8 px-4 shadow-xl rounded-lg sm:px-10">
                {children}
            </div>
        </div>
    </div>
);

export default AuthLayout;