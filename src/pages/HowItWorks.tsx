"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Search, CalendarCheck, Package, Sparkles, RotateCcw } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <Search size={32} />,
      title: "Browse Collection",
      desc: "Explore our curated selection of premium Chaniya Cholis online or on our Instagram page."
    },
    {
      icon: <CalendarCheck size={32} />,
      title: "Reserve Outfit",
      desc: "Message us on WhatsApp with the outfit code and your event dates to check availability and book."
    },
    {
      icon: <Package size={32} />,
      title: "Pickup",
      desc: "Collect your outfit from our boutique location in Cambridge/Kitchener. Security deposit is required at this time."
    },
    {
      icon: <Sparkles size={32} />,
      title: "Enjoy Navratri",
      desc: "Wear your stunning designer outfit and celebrate with confidence. Tag us in your photos!"
    },
    {
      icon: <RotateCcw size={32} />,
      title: "Return",
      desc: "Return the outfit after your event. We handle all the professional dry cleaning for you."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">How Renting Works</h1>
            <p className="text-xl text-primary/60">Five simple steps to your dream Navratri look.</p>
            <div className="w-24 h-1 bg-secondary mx-auto mt-8" />
          </div>

          <div className="space-y-12 relative">
            {/* Vertical Line for Desktop */}
            <div className="hidden md:block absolute left-[2.25rem] top-0 bottom-0 w-0.5 bg-secondary/20 z-0" />
            
            {steps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-center group">
                <div className="bg-secondary text-primary p-5 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>
                <div className="flex-1 bg-white p-8 rounded-[2rem] shadow-sm border border-secondary/10 group-hover:shadow-md transition-shadow">
                  <h3 className="text-2xl font-bold text-primary mb-3 flex items-center gap-4">
                    <span className="text-secondary/30 text-4xl font-serif">0{i + 1}</span>
                    {step.title}
                  </h3>
                  <p className="text-primary/70 leading-relaxed text-lg">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 p-10 bg-primary text-background rounded-[3rem] text-center relative overflow-hidden">
            <div className="mandala-bg absolute inset-0" />
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-6">Important Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                <div className="space-y-4">
                  <h4 className="text-secondary font-bold uppercase tracking-widest text-sm">Rental Period</h4>
                  <p className="text-background/70">Standard rental is for 3 days. Extended rentals can be arranged upon request for an additional fee.</p>
                </div>
                <div className="space-y-4">
                  <h4 className="text-secondary font-bold uppercase tracking-widest text-sm">Security Deposit</h4>
                  <p className="text-background/70">A refundable security deposit is required for all rentals. This is returned in full upon safe return of the outfit.</p>
                </div>
                <div className="space-y-4">
                  <h4 className="text-secondary font-bold uppercase tracking-widest text-sm">Cleaning</h4>
                  <p className="text-background/70">Professional dry cleaning is included in your rental price. Please do not attempt to wash the outfits yourself.</p>
                </div>
                <div className="space-y-4">
                  <h4 className="text-secondary font-bold uppercase tracking-widest text-sm">Alterations</h4>
                  <p className="text-background/70">Minor temporary adjustments can be made. Permanent alterations are strictly prohibited.</p>
                </div>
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