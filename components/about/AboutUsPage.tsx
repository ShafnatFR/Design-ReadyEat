import React from 'react';
import { Page } from '../../types';
import LandingHeader from '../landing/LandingHeader';
import Footer from '../common/Footer';

interface AboutUsPageProps {
    onNavigate: (page: Page, params?: any) => void;
}

const AboutUsPage: React.FC<AboutUsPageProps> = ({ onNavigate }) => {
    const teamMembers = [
        { name: 'Jane Doe', role: 'CEO & Founder', imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400' },
        { name: 'John Smith', role: 'Head Chef', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400' },
        { name: 'Emily Jones', role: 'Marketing Director', imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400' },
        { name: 'Michael Brown', role: 'Operations Manager', imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400' },
    ];
    
    const values = [
      { title: 'Quality', description: 'We source the finest ingredients to create dishes that are both delicious and nutritious.' },
      { title: 'Convenience', description: 'Ready-to-eat meals delivered to your doorstep, saving you time and effort.' },
      { title: 'Customer First', description: 'Your satisfaction is our top priority. We are always here to help.'},
    ];

    return (
        <>
            <LandingHeader onNavigate={onNavigate} />
            <main>
                <section className="bg-gray-50 py-20 text-center">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <h1 className="text-5xl font-extrabold text-dark-text">About ReadyEat</h1>
                        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">Your favorite meals, ready to eat, delivered right to your door.</p>
                    </div>
                </section>
                
                <section className="py-20">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl font-bold text-dark-text mb-4">Our Story</h2>
                                <p className="text-gray-600 leading-relaxed">
                                    ReadyEat was founded in 2023 with a simple mission: to make delicious, high-quality food accessible to everyone. We believe that a great meal can bring people together and create lasting memories. Our team of talented chefs and dedicated staff work tirelessly to craft meals that are not only tasty but also made with love and care. From our kitchen to your table, we are committed to providing an exceptional dining experience.
                                </p>
                            </div>
                            <div>
                                <img src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=800" alt="Team working" className="rounded-lg shadow-xl"/>
                            </div>
                        </div>
                    </div>
                </section>
                
                <section className="bg-gray-50 py-20">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl font-bold text-dark-text mb-12">Our Values</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {values.map(value => (
                                <div key={value.title} className="p-8 bg-white rounded-lg shadow-md">
                                    <h3 className="text-2xl font-semibold text-primary mb-3">{value.title}</h3>
                                    <p className="text-gray-600">{value.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-20 text-center">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-3xl font-bold text-dark-text mb-12">Meet Our Team</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {teamMembers.map(member => (
                                <div key={member.name}>
                                    <img src={member.imageUrl} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 shadow-lg object-cover" />
                                    <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
                                    <p className="text-gray-500">{member.role}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer onNavigate={onNavigate} />
        </>
    );
};

export default AboutUsPage;