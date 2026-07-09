"use client";

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Clock, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      {/* Hero Section - Editorial Style */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-chaniya-choli.png" 
            alt="Luxury Gujarati Chaniya Choli with Heritage Embroidery" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent" />
        </div>
        
        <div className="relative z-10 px-6 md:px-20 max-w-5xl pt-24 md:pt-32">
          <div className="space-y-8 md:space-y-12 animate-in fade-in slide-in-from-left duration-1000">
            <div className="flex items-center gap-4 mb-4 md:mb-6">
              <div className="w-12 h-[1px] bg-[#e1c340]" />
              <span className="text-[#e1c340] text-[10px] md:text-xs uppercase tracking-[0.5em] font-sans-alt font-bold">
                Ontario's Premier Boutique
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight md:leading-[1.1] tracking-tighter">
              Celebrate <br /> 
              <span className="text-[#e1c340] italic font-serif font-light">Navratri</span> <br />
              in Style
            </h1>
            
            <p className="text-lg md:text-xl text-white/70 font-light tracking-wide max-w-xl leading-relaxed">
              Curated authentic Gujarati heritage wear. Experience the luxury of designer Chaniya Cholis for your most celebrated moments.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <Button asChild size="lg" className="bg-[#e1c340] hover:bg-white text-primary font-bold px-12 py-8 rounded-full text-sm uppercase tracking-widest transition-all duration-500 hover:scale-105">
                <Link to="/collection">Explore Collection</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 animate-<dyad-write path="src/pages/Index.tsx" description="Completing the Index.tsx file with the new hero image.">
"use client";

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShieldCheck, Clock, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      {/* Hero Section - Editorial Style */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-chaniya-choli.png" 
            alt="Luxury Gujarati Chaniya Choli with Heritage Embroidery" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent" />
        </div>
        
        <div className="relative z-10 px-6 md:px-20 max-w-5xl pt-24 md:pt-32">
          <div className="space-y-8 md:space-y-12 animate-in fade-in slide-in-from-left duration-1000">
            <div className="flex items-center gap-4 mb-4 md:mb-6">
              <div className="w-12 h-[1px] bg-[#e1c340]" />
              <span className="text-[#e1c340] text-[10px] md:text-xs uppercase tracking-[0.5em] font-sans-alt font-bold">
                Ontario's Premier Boutique
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight md:leading-[1.1] tracking-tighter">
              Celebrate <br /> 
              <span className="text-[#e1c340] italic font-serif font-light">Navratri</span> <br />
              in Style
            </h1>
            
            <p className="text-lg md:text-xl text-white/70 font-light tracking-wide max-w-xl leading-relaxed">
              Curated authentic Gujarati heritage wear. Experience the luxury of designer Chaniya Cholis for your most celebrated moments.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <Button asChild size="lg" className="bg-[#e1c340] hover:bg-white text-primary font-bold px-12 py-8 rounded-full text-sm uppercase tracking-widest transition-all duration-500 hover:scale-105">
                <Link to="/collection">Explore Collection</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 animate-bounce opacity-50">
          <span className="text-white text-[8px] uppercase tracking-[0.4em] font-sans-alt">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* Heritage Section */}
      <section className="py-32 px-6 bg-white relative overflow-hidden">
        <div className="mandala-bg absolute inset-0 opacity-[0.03]" />
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
              <div className="relative z-10 space-y-8">
                <h2 className="text-4xl md:text-6xl font-bold text-primary leading-tight">
                  A Legacy of <br /> <span className="text-secondary italic">Craftsmanship</span>
                </h2>
                <p className="text-primary/60 text-lg leading-relaxed max-w-xl">
                  Rang Rasiya is where the vibrant spirit of Navratri meets timeless elegance. Based in Ontario, Canada, we specialize in premium Chaniya Choli rentals, offering a thoughtfully curated collection inspired by the rich traditions of Gujarat. Our mission is to make beautiful ethnic fashion affordable, accessible, and stress-free, so you can celebrate every Garba night with confidence. Every outfit is professionally cleaned, carefully maintained, and selected for its quality, comfort, and craftsmanship. With personalized service, tailoring expertise, and a passion for preserving Indian culture, Rang Rasiya delivers more than a rental—we help you create unforgettable festive memories, one twirl at a time.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6 pt-12">
                <img src="https://images.unsplash.com/photo-1610030469668-935142b96fe4?auto=format&fit=crop&q=80&w=600" className="rounded-[2rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" alt="Detail 1" />
                <img src="https://images.unsplash.com/photo-1595910129103-57b047393602?auto=format&fit=crop&q=80&w=600" className="rounded-[2rem] shadow-2xl" alt="Detail 2" />
              </div>
              <div className="space-y-6">
                <img src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=600" className="rounded-[2rem] shadow-2xl" alt="Detail 3" />
                <img src="https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=80&w=600" className="rounded-[2rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" alt="Detail 4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features - Refined */}
      <section className="py-32 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-4">
            <span className="text-secondary text-[10px] uppercase tracking-[0.5em] font-bold">The Experience</span>
            <h2 className="text-4xl md:text-5xl font-bold text-primary">Why Choose Rangrasiya</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                icon: <Sparkles className="text-secondary" size={28} />,
                title: "Curated Luxury",
                desc: "Each ensemble is a masterpiece, vetted for authenticity and premium craftsmanship."
              },
              {
                icon: <ShieldCheck className="text-secondary" size={28} />,
                title: "Seamless Trust",
                desc: "Transparent policies and professional care ensure your peace of mind."
              },
              {
                icon: <Clock className="text-secondary" size={28} />,
                title: "Bespoke Service",
                desc: "Personalized styling consultations to help you find your perfect heritage look."
              }
            ].map((feature, i) => (
              <div key={i} className="group text-center space-y-6 p-10 rounded-[3rem] hover:bg-white transition-all duration-500 hover:shadow-2xl border border-transparent hover:border-secondary/10">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-primary uppercase tracking-widest">{feature.title}</h3>
                <p className="text-primary/50 leading-relaxed font-light">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-primary text-background relative overflow-hidden">
        <div className="mandala-bg absolute inset-0 opacity-[0.05]" />
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-10">
          <h2 className="text-4xl md:text-7xl font-bold leading-tight">Your Heritage <br /> <span className="text-[#e1c340] italic">Awaits</span></h2>
          <p className="text-xl text-background/60 font-light max-w-2xl mx-auto leading-relaxed">
            Join the elite circle of women who celebrate with Rangrasiya. Our 2026 collection is now open for exclusive bookings.
          </p>
          <Button asChild size="lg" className="bg-[#e1c340] hover:bg-white text-primary font-bold px-16 py-10 rounded-full text-lg uppercase tracking-widest transition-all duration-500">
            <Link to="/collection" className="flex items-center gap-3">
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