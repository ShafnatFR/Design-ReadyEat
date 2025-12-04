import React from 'react';
import { Page, Product } from '../../types';
import LandingHeader from './LandingHeader';
import HeroSection from './HeroSection';
import CategoriesSection from './CategoriesSection';
import BestProductSection from './BestProductSection';
import Footer from '../common/Footer';

interface LandingPageProps {
    onNavigate: (page: Page, params?: { category: Product['category'] }) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <>
      <LandingHeader onNavigate={onNavigate} />
      <main>
        <HeroSection onNavigate={onNavigate} />
        <CategoriesSection onNavigate={onNavigate} />
        <BestProductSection onNavigate={onNavigate}/>
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  );
};

export default LandingPage;