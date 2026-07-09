"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Info, ArrowUpRight } from 'lucide-react';

const outfits = [
  {
    id: "RR-001",
    name: "Royal Marwari Red",
    size: "M - L (Adjustable)",
    color: "Deep Red & Gold",
    price: "$85",
    deposit: "$100",
    available: true,
    image: "dyad-media://media/peaceful-meerkat-crawl/.dyad/media/74b8f862701f6b7a0e1af21c64aecd6cbee03bc5439048473ebd6c40a1eaa437.png" // Swapped with the uploaded 2.1.png image
  },
  {
    id: "RR-002",
    name: "Emerald Heritage",
    size: "S - M",
    color: "Emerald Green",
    price: "$95",
    deposit: "$100",
    available: true,
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "RR-003",
    name: "Midnight Mirror Work",
    size: "L - XL",
    color: "Navy Blue",
    price: "$110",
    deposit: "$150",
    available: false,
    image: "https://images.unsplash.com/photo-1595910129103-57b047393602?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "RR-004",
    name: "Saffron Sunset",
    size: "M",
    color: "Mustard Yellow",
    price: "$80",
    deposit: "$100",
    available: true,
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "RR-005",
    name: "Vintage Ivory",
    size: "S - M",
    color: "Ivory & Multi",
    price: "$120",
    deposit: "$150",
    available: true,
    image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "RR-006",
    name: "Pink Peony",
    size: "M - L",
    color: "Rani Pink",
    price: "$90",
    deposit: "$100",
    available: true,
    image: "https://images.unsplash.com/photo-1610030469668-935142b96fe4?auto=format&fit=crop&q=80&w=800"
  }
];

const Collection = () => {
  const customWhatsAppUrl = "https://wa.me/message/L4OD3BMDLVVUO1";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <section className="pt-40 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="space-y-4">
              <span className="text-secondary text-[10px] uppercase tracking-[0.5em] font-bold">The 2026 Edit</span>
              <h1 className="text-5xl md:text-7xl font-bold text-primary">Our Collection</h1>
              <p className="text-primary/50 max-w-xl text-lg font-light leading-relaxed">
                A curated selection of heritage ensembles, each handpicked for its timeless elegance and artisanal detail.
              </p>
            </div>
            <div className="flex items-center gap-4 text-primary/40 text-xs<dyad-write path="src/pages/Collection.tsx" description="Completing the Collection page with the updated first outfit image and the custom WhatsApp redirect link.">
"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Info, ArrowUpRight } from 'lucide-react';

const outfits = [
  {
    id: "RR-001",
    name: "Royal Marwari Red",
    size: "M - L (Adjustable)",
    color: "Deep Red & Gold",
    price: "$85",
    deposit: "$100",
    available: true,
    image: "/2.1.png" // Swapped with the uploaded 2.1.png image
  },
  {
    id: "RR-002",
    name: "Emerald Heritage",
    size: "S - M",
    color: "Emerald Green",
    price: "$95",
    deposit: "$100",
    available: true,
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "RR-003",
    name: "Midnight Mirror Work",
    size: "L - XL",
    color: "Navy Blue",
    price: "$110",
    deposit: "$150",
    available: false,
    image: "https://images.unsplash.com/photo-1595910129103-57b047393602?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "RR-004",
    name: "Saffron Sunset",
    size: "M",
    color: "Mustard Yellow",
    price: "$80",
    deposit: "$100",
    available: true,
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "RR-005",
    name: "Vintage Ivory",
    size: "S - M",
    color: "Ivory & Multi",
    price: "$120",
    deposit: "$150",
    available: true,
    image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "RR-006",
    name: "Pink Peony",
    size: "M - L",
    color: "Rani Pink",
    price: "$90",
    deposit: "$100",
    available: true,
    image: "https://images.unsplash.com/photo-1610030469668-935142b96fe4?auto=format&fit=crop&q=80&w=800"
  }
];

const Collection = () => {
  const customWhatsAppUrl = "https://wa.me/message/L4OD3BMDLVVUO1";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <section className="pt-40 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="space-y-4">
              <span className="text-secondary text-[10px] uppercase tracking-[0.5em] font-bold">The 2026 Edit</span>
              <h1 className="text-5xl md:text-7xl font-bold text-primary">Our Collection</h1>
              <p className="text-primary/50 max-w-xl text-lg font-light leading-relaxed">
                A curated selection of heritage ensembles, each handpicked for its timeless elegance and artisanal detail.
              </p>
            </div>
            <div className="flex items-center gap-4 text-primary/40 text-xs uppercase tracking-widest font-sans-alt">
              <span>Showing {outfits.length} Masterpieces</span>
              <div className="w-12 h-[1px] bg-primary/10" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
            {outfits.map((outfit) => (
              <div key={outfit.id} className="group flex flex-col space-y-6">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[2.5rem] luxury-shadow">
                  <img 
                    src={outfit.image} 
                    alt={outfit.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute top-6 right-6">
                    <Badge className={outfit.available ? "bg-green-500/90 backdrop-blur-md" : "bg-red-500/90 backdrop-blur-md"}>
                      {outfit.available ? "Available" : "Reserved"}
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <Button 
                      className="bg-white text-primary hover:bg-secondary hover:text-white rounded-full px-8 py-6 font-bold uppercase tracking-widest text-xs transition-all duration-500 translate-y-4 group-hover:translate-y-0"
                      onClick={() => window.open(`${customWhatsAppUrl}?text=I'm interested in renting ${outfit.name} (${outfit.id})`, '_blank')}
                    >
                      Quick Inquiry
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-4 px-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-secondary font-bold mb-1">{outfit.id}</p>
                      <h3 className="text-2xl font-bold text-primary group-hover:text-secondary transition-colors duration-300">{outfit.name}</h3>
                    </div>
                    <p className="text-2xl font-bold text-primary">{outfit.price}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6 py-4 border-y border-secondary/10">
                    <div className="space-y-1">
                      <p className="text-[9px] uppercase tracking-widest text-primary/40 font-bold">Size</p>
                      <p className="text-sm font-medium text-primary/70">{outfit.size}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] uppercase tracking-widest text-primary/40 font-bold">Security</p>
                      <p className="text-sm font-medium text-primary/70">{outfit.deposit}</p>
                    </div>
                  </div>

                  <Button 
                    variant="ghost"
                    className="w-full group/btn flex items-center justify-between text-primary/60 hover:text-primary p-0 h-auto"
                    onClick={() => window.open(`${customWhatsAppUrl}?text=I'm interested in renting ${outfit.name} (${outfit.id})`, '_blank')}
                  >
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Book on WhatsApp</span>
                    <ArrowUpRight size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-40 p-12 md:p-20 bg-white rounded-[4rem] luxury-shadow border border-secondary/10 flex flex-col lg:flex-row items-center gap-12 text-center lg:text-left">
            <div className="w-24 h-24 bg-secondary/10 rounded-full flex items-center justify-center shrink-0">
              <Info size={40} className="text-secondary" />
            </div>
            <div className="flex-1 space-y-4">
              <h4 className="text-3xl font-bold text-primary">Bespoke Inquiries</h4>
              <p className="text-primary/50 text-lg font-light leading-relaxed">
                Our collection is constantly evolving with new arrivals from India's finest designers. If you have a specific vision, contact our stylists for a private consultation.
              </p>
            </div>
            <Button 
              className="bg-primary hover:bg-secondary text-white rounded-full px-12 py-8 font-bold uppercase tracking-widest text-sm transition-all duration-500"
              onClick={() => window.open(`${customWhatsAppUrl}?text=Hello! I would like to book a private styling consultation.`, '_blank')}
            >
              Contact Stylist
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Collection;