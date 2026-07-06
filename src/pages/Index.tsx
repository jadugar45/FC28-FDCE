"use client";

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Clock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=2000" 
            alt="Garba Celebration" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 to-primary/80" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-block mb-6 px-4 py-1 border border-secondary/50 rounded-full">
            <span className="text-secondary text-xs uppercase tracking-[0.3em]">Ontario's Premium Rental Boutique</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-background mb-6 leading-tight">
            Celebrate Navratri <br /> <span className="text-secondary italic">in Style</span>
          </h1>
          <p className="text-xl text-background/80 mb-10 font-light tracking-wide max-w-2xl mx-auto">
            Premium Chaniya Choli Rentals in Ontario. Experience the luxury of designer heritage wear without the designer price tag.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-primary font-bold px-10 py-7 rounded-full text-lg">
              <Link to="/collection">Browse Collection</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-background text-background hover:bg-background hover:text-primary px-10 py-7 rounded-full text-lg">
              <Link to="/how-it-works">How it Works</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">The Rang Rastiya Experience</h2>
            <div className="w-24 h-1 bg-secondary mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Star className="text-secondary" size={32} />,
                title: "Premium Quality",
                desc: "Handpicked, authentic Gujarati designs with intricate embroidery and premium fabrics."
              },
              {
                icon: <ShieldCheck className="text-secondary" size={32} />,
                title: "Hassle-Free",
                desc: "Simple rental process with transparent pricing and professional dry cleaning included."
              },
              {
                icon: <Clock className="text-secondary" size={32} />,
                title: "Local Pickup",
                desc: "Convenient pickup locations across Cambridge, Kitchener, and Waterloo areas."
              }
            ].map((feature, i) => (
              <div key={i} className="text-center p-8 rounded-3xl bg-background/50 border border-secondary/10 hover:shadow-xl transition-shadow">
                <div className="flex justify-center mb-6">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-4 text-primary uppercase tracking-wider">{feature.title}</h3>
                <p className="text-primary/70 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-background relative overflow-hidden">
        <div className="mandala-bg absolute inset-0" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to find your perfect look?</h2>
          <p className="text-xl text-background/70 mb-10">Our 2024 Navratri collection is now available for booking. Limited pieces available.</p>
          <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-primary font-bold px-12 py-8 rounded-full text-xl">
            <Link to="/collection" className="flex items-center gap-2">
              View Collection <ArrowRight size={20} />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;