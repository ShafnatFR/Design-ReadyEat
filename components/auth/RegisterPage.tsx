import React from 'react';
import type { Page } from '../../types';

interface RegisterPageProps {
  onNavigate: (page: Page) => void;
}

const AuthLayout: React.FC<{ children: React.ReactNode; title: string; onNavigate: (page: Page) => void; }> = ({ children, title, onNavigate }) => (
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
            <h2 className="mt-6 text-center text-3xl font-extrabold text-dark">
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

export const RegisterPage: React.FC<RegisterPageProps> = ({ onNavigate }) => {
  return (
    <AuthLayout title="Create your new account" onNavigate={onNavigate}>
      <form className="space-y-6" action="#" method="POST">
        <div>
          <label htmlFor="fullname" className="block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <div className="mt-1">
            <input
              id="fullname"
              name="fullname"
              type="text"
              autoComplete="name"
              required
              className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            />
          </div>
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email address
          </label>
          <div className="mt-1">
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <div className="mt-1">
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            />
          </div>
        </div>

        <div className="flex items-start">
          <div className="flex items-center h-5">
            <input
              id="terms"
              name="terms"
              type="checkbox"
              className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
            />
          </div>
          <div className="ml-3 text-sm">
            <label htmlFor="terms" className="font-medium text-gray-700">
              I agree to the{' '}
              <a href="#" className="text-primary hover:text-orange-700">
                Terms and Conditions
              </a>
            </label>
          </div>
        </div>

        <div>
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-dark hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dark"
          >
            Create account
          </button>
        </div>
      </form>
       <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('login'); }} className="font-medium text-primary hover:text-orange-700">
            Sign in
          </a>
        </p>
    </AuthLayout>
  );
};
