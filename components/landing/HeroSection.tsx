import React from 'react';
import { Page } from '../../types';
import { heroProduct } from '../../constants';
import { formatRupiah } from '../../utils';

interface HeroSectionProps {
    onNavigate: (page: Page, params?: any) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => (
    <section className="bg-gradient-to-br from-secondary to-primary pt-8 pb-20 text-white rounded-br-[80px] overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6 md:text-left text-center">
                    <h1 className="text-5xl md:text-6xl font-light leading-tight">Delicious Every <br /> <span className="font-extrabold">FOOD</span> bite</h1>
                    <p className="text-orange-100 text-lg max-w-md mx-auto md:mx-0">{heroProduct.description}</p>
                    <div className="flex items-baseline space-x-4 justify-center md:justify-start"><span className="text-5xl font-bold">{formatRupiah(heroProduct.price)}</span></div>
                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                        <button onClick={() => onNavigate('listing')} className="bg-secondary text-dark-text px-8 py-4 rounded-md text-lg font-bold hover:bg-amber-300 transition-transform hover:scale-105 shadow-xl hover:shadow-2xl">ORDER NOW</button>
                        <div className="bg-white/30 backdrop-blur-sm p-3 rounded-xl shadow-lg flex items-center space-x-3">
                            <img src={heroProduct.imageUrl} alt={heroProduct.name} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                            <div>
                                <h4 className="font-bold text-white">{heroProduct.name}</h4>
                                <p className="text-xs text-orange-100 truncate w-32">{heroProduct.description}</p>
                                <span className="text-sm font-bold text-secondary">{formatRupiah(heroProduct.price)}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="hidden md:flex justify-center items-center"><img src={heroProduct.imageUrl} alt={heroProduct.name} className="w-full max-w-md rounded-full object-cover shadow-2xl" /></div>
            </div>
        </div>
    </section>
);

export default HeroSection;