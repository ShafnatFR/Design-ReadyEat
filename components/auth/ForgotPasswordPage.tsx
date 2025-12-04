import React from 'react';
import { Page } from '../../types';
import AuthLayout from './AuthLayout';

interface ForgotPasswordPageProps {
    onNavigate: (page: Page, params?: any) => void;
}

const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ onNavigate }) => {
  return (
    <AuthLayout title="Reset your password" onNavigate={onNavigate}>
        <p className="text-center text-sm text-gray-600 mb-4">Enter your email address and we will send you a link to reset your password.</p>
      <form className="space-y-6" action="#" method="POST">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
          <div className="mt-1"><input id="email" name="email" type="email" autoComplete="email" required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"/></div>
        </div>
        <div><button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-dark-text hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-dark-text">Send reset link</button></div>
      </form>
       <p className="mt-6 text-center text-sm text-gray-600">Remember your password?{' '}<a href="#" onClick={(e) => { e.preventDefault(); onNavigate('login'); }} className="font-medium text-primary hover:text-orange-700">Back to sign in</a></p>
    </AuthLayout>
  );
};

export default ForgotPasswordPage;