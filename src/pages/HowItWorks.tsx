"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Search, CalendarCheck, Package, Sparkles, RotateCcw } from 'lucide-react';
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const HowItWorks = () => {
  const steps = [
    {
      icon: <Search size={28} />,
      title: "The Discovery",
      desc: "Browse our digital catalog or visit our Instagram for the latest heritage arrivals."
    },
    {
      icon: <CalendarCheck size={28} />,
      title: "The Reservation",
      desc: "Connect with our concierge on WhatsApp to confirm availability for your event dates."
    },
    {
      icon: <Package size={28} />,
      title: "The Collection",
      desc: "Visit our private boutique for pickup. We ensure every piece is perfectly prepped for you."
    },
    {
      icon: <Sparkles size={28} />,
      title: "The Celebration",
      desc: "Step into the spotlight with confidence. Your heritage look is ready for the grandest stage."
    },
    {
      icon: <RotateCcw size={28} />,
      title: "The Return",
      desc: "Simply return the ensemble after your event. We handle the professional restoration and care."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <section className="pt-40 pb-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-32 space-y-6">
            <span className="text-secondary text-[10px] uppercase tracking-[0.5em] font-bold">The Experience</span>
            <h1 className="text-5xl md:text-7xl font-bold text-primary">The Rental Journey</h1>
            <p className="text-primary/50 text-xl font-light max-w-2xl mx-auto leading-relaxed">
              Five refined steps to your perfect heritage ensemble.
            </p>
          </div>

          <div className="space-y-32 relative">
            {/* Vertical Line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-secondary/50 via-secondary/20 to-transparent hidden md:block" />
            
            {steps.map((step, i) => (
              <div key={i} className={cn(
                "relative z-10 flex flex-col md:flex-row items-center gap-12 md:gap-24",
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              )}>
                <div className="flex-1 text-center md:text-left space-y-6">
                  <div className={cn(
                    "flex items-center gap-4 mb-4 justify-center md:justify-start",
                    i % 2 !== 0 && "md:justify-end md:text-right"
                  )}>
                    <span className="text-6xl font-serif italic text-secondary/20">0{i + 1}</span>
                    <h3 className="text-3xl font-bold text-primary">{step.title}</h3>
                  </div>
                  <p className={cn(
                    "text-primary/60 text-lg font-light leading-relaxed",
                    i % 2 !== 0 && "md:text-right"
                  )}>
                    {step.desc}
                  </p>
                </div>
                
                <div className="relative">
                  <div className="w-20 h-20 bg-white rounded-full luxury-shadow flex items-center justify-center text-secondary relative z-10 border border-secondary/10">
                    {step.icon}
                  </div>
                  <div className="absolute inset-0 bg-secondary/5 blur-2xl rounded-full scale-150" />
                </div>
                
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>

          <div className="mt-48 p-16 md:p-24 bg-primary text-background rounded-[4rem] relative overflow-hidden luxury-shadow">
            <div className="mandala-bg absolute inset-0 opacity-[0.05]" />
            <div className="relative z-10 space-y-16">
              <div className="text-center space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold">Boutique Policies</h2>
                <p className="text-background/50 font-light">Ensuring a premium experience for every client.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                {[
                  { title: "Rental Period", desc: "Standard 3-day rental. Extended periods available upon request for destination celebrations." },
                  { title: "Security Deposit", desc: "A fully refundable deposit is required to ensure the preservation of our heritage pieces." },
                  { title: "Professional Care", desc: "All dry cleaning and restoration are handled by our specialist partners. No self-cleaning required." },
                  { title: "Alterations", desc: "Minor temporary adjustments can be facilitated by our in-house stylists for a perfect fit." }
                ].map((policy, i) => (
                  <div key={i} className="space-y-4">
                    <h4 className="text-[#e1c340] text-xs uppercase tracking-[0.3em] font-bold">{policy.title}</h4>
                    <p className="text-background/70 font-light leading-relaxed">{policy.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default HowItWorks;