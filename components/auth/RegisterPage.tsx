import React from 'react';
import { Page } from '../../types';
import AuthLayout from './AuthLayout';

interface RegisterPageProps {
    onNavigate: (page: Page, params?: any) => void;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ onNavigate }) => {
  return (
    <AuthLayout title="Create your new account" onNavigate={onNavigate}>
      <form className="space-y-6" action="#" method="POST">
        <div>
          <label htmlFor="fullname" className="block text-sm font-medium text-gray-700">Full Name</label>
          <div className="mt-1"><input id="fullname" name="fullname" type="text" autoComplete="name" required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"/></div>
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
          <div className="mt-1"><input id="email" name="email" type="email" autoComplete="email" required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"/></div>
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
          <div className="mt-1"><input id="password" name="password" type="password" autoComplete="new-password" required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"/></div>
        </div>
        <div className="flex items-start">
          <div className="flex items-center h-5"><input id="terms" name="terms" type="checkbox" className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"/></div>
          <div className="ml-3 text-sm"><label htmlFor="terms" className="font-medium text-gray-700">I agree to the{' '}<a href="#" className="text-primary hover:text-orange-700">Terms and Conditions</a></label></div>
        </div>
        <div><button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-dark-text hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dark-text">Create account</button></div>
      </form>
       <p className="mt-6 text-center text-sm text-gray-600">Already have an account?{' '}<a href="#" onClick={(e) => { e.preventDefault(); onNavigate('login'); }} className="font-medium text-primary hover:text-orange-700">Sign in</a></p>
    </AuthLayout>
  );
};

export default RegisterPage;