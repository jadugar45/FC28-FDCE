"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-secondary rounded-[3rem] z-0" />
              <img 
                src="https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=80&w=1000" 
                alt="Traditional Indian Wear" 
                className="relative z-10 w-full h-[600px] object-cover rounded-[3rem] shadow-2xl"
              />
            </div>
            
            <div className="space-y-8">
              <div className="inline-block px-4 py-1 bg-secondary/10 border border-secondary/30 rounded-full">
                <span className="text-secondary text-xs uppercase tracking-[0.3em] font-bold">Our Story</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-primary leading-tight">
                Preserving Tradition, <br /> <span className="text-secondary italic">Sharing Elegance</span>
              </h1>
              <div className="space-y-6 text-lg text-primary/70 leading-relaxed">
                <p>
                  Rang Rastiya was born out of a deep love for Gujarati heritage and the vibrant spirit of Navratri. Based in the heart of Ontario, we realized that many women in our community wanted to wear authentic, high-quality designer Chaniya Cholis but found it difficult to justify the high cost for a once-a-year celebration.
                </p>
                <p>
                  We started as a small home-based boutique with just a dozen carefully selected pieces. Our mission is simple: to make luxury Indian fashion accessible through a premium rental service that feels like a high-end boutique experience.
                </p>
                <p>
                  Every outfit in our collection is handpicked for its intricate embroidery, quality fabric, and timeless design. We believe that every woman deserves to feel like a queen during Garba, and we are here to help you find that perfect look.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-secondary/20">
                <div>
                  <h4 className="text-3xl font-bold text-primary">10+</h4>
                  <p className="text-secondary uppercase tracking-widest text-xs font-bold">Premium Outfits</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-primary">100%</h4>
                  <p className="text-secondary uppercase tracking-widest text-xs font-bold">Authentic Designs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-background relative overflow-hidden">
        <div className="mandala-bg absolute inset-0" />
        <div className="max-w-4xl mx-auto text-center relative z-10 px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 italic">"Fashion is about tradition, but style is about how you carry it."</h2>
          <p className="text-secondary tracking-[0.3em] uppercase text-sm font-bold">— Rang Rastiya Boutique</p>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default About;