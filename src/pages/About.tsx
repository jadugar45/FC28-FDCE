"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Gem, Award, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <section className="pt-40 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -top-10 -left-10 w-full h-full border border-secondary/20 rounded-[3rem] z-0" />
              
              {/* CSS-only decorative panel replacing the hero image */}
              <div className="relative z-10 w-full h-[700px] rounded-[3rem] luxury-shadow bg-primary overflow-hidden flex flex-col items-center justify-center text-center px-12">
                <div className="mandala-bg absolute inset-0 opacity-[0.08]" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-secondary/30" />
                
                <div className="relative z-10 space-y-8">
                  <div className="w-20 h-20 mx-auto rounded-full bg-[#e1c340]/10 border border-[#e1c340]/40 flex items-center justify-center">
                    <Gem size={32} className="text-[#e1c340]" />
                  </div>
                  <div className="flex items-center justify-center gap-4">
                    <div className="w-8 h-[1px] bg-[#e1c340]" />
                    <span className="text-[#e1c340] text-[10px] uppercase tracking-[0.5em] font-sans-alt font-bold">Est. Ontario</span>
                    <div className="w-8 h-[1px] bg-[#e1c340]" />
                  </div>
                  <h3 className="text-4xl md:text-5xl font-bold text-white italic font-serif leading-tight">
                    Rangrasiya
                  </h3>
                  <p className="text-background/60 text-sm uppercase tracking-[0.3em] font-sans-alt">
                    Heritage Boutique
                  </p>
                </div>
              </div>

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

      {/* Values Strip - CSS only, replaces need for imagery */}
      <section className="py-24 px-6 bg-white border-y border-secondary/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: <Gem size={26} />, title: "Handpicked Quality", desc: "Every piece vetted for authenticity, fabric integrity, and craftsmanship." },
            { icon: <Award size={26} />, title: "Trusted Heritage", desc: "Designs rooted in generations of Gujarati textile tradition." },
            { icon: <Sparkles size={26} />, title: "Effortless Elegance", desc: "Making luxury ethnic wear accessible for every celebration." }
          ].map((item, i) => (
            <div key={i} className="text-center space-y-6 px-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-primary uppercase tracking-widest">{item.title}</h3>
              <p className="text-primary/50 font-light leading-relaxed">{item.desc}</p>
            </div>
          ))}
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