"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <section className="pt-40 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -top-10 -left-10 w-full h-full border border-secondary/20 rounded-[3rem] z-0" />
              <img 
                src="https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=80&w=1200" 
                alt="Heritage Craftsmanship" 
                className="relative z-10 w-full h-[700px] object-cover rounded-[3rem] luxury-shadow"
              />
              <div className="absolute -bottom-10 -right-10 bg-white p-10 rounded-[2rem] luxury-shadow z-20 hidden md:block max-w-xs">
                <p className="text-primary italic text-lg leading-relaxed">
                  "Our mission is to preserve the soul of Gujarati craftsmanship while making luxury accessible."
                </p>
              </div>
            </div>
            
            <div className="space-y-12 order-1 lg:order-2">
              <div className="space-y-6">
                <span className="text-secondary text-[10px] uppercase tracking-[0.5em] font-bold">Our Legacy</span>
                <h1 className="text-5xl md:text-7xl font-bold text-primary leading-[1.1]">
                  Preserving <br /> <span className="text-secondary italic">Tradition</span>
                </h1>
              </div>
              
              <div className="space-y-8 text-lg text-primary/60 font-light leading-relaxed">
                <p>
                  Rangrasiya was founded on the belief that heritage should be lived, not just remembered. Based in Ontario, we bridge the gap between the artisanal heart of India and the vibrant celebrations of our local community.
                </p>
                <p>
                  What began as a private collection of handpicked ensembles has evolved into Ontario's premier destination for authentic Chaniya Choli rentals. We specialize in pieces that carry the weight of history—intricate mirror work, hand-woven fabrics, and designs that have graced celebrations for generations.
                </p>
                <p>
                  Every outfit in our boutique is a testament to our commitment to quality. We don't just rent clothes; we provide the confidence and elegance that comes with wearing a true masterpiece of Indian fashion.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-12 pt-12 border-t border-secondary/10">
                <div className="space-y-2">
                  <h4 className="text-5xl font-bold text-primary">10+</h4>
                  <p className="text-secondary text-[10px] uppercase tracking-[0.3em] font-bold">Masterpiece Ensembles</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-5xl font-bold text-primary">100%</h4>
                  <p className="text-secondary text-[10px] uppercase tracking-[0.3em] font-bold">Authentic Heritage</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-40 bg-primary text-background relative overflow-hidden">
        <div className="mandala-bg absolute inset-0 opacity-[0.05]" />
        <div className="max-w-4xl mx-auto text-center relative z-10 px-6 space-y-12">
          <h2 className="text-4xl md:text-6xl font-bold italic leading-tight">
            "Fashion is the armor to survive the reality of everyday life."
          </h2>
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-[1px] bg-[#e1c340]" />
            <p className="text-[#e1c340] tracking-[0.5em] uppercase text-xs font-bold">The Rangrasiya Philosophy</p>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default About;