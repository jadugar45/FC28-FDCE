"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Info } from 'lucide-react';

const outfits = [
  {
    id: "RR-001",
    name: "Royal Marwari Red",
    size: "M - L (Adjustable)",
    color: "Deep Red & Gold",
    price: "$85",
    deposit: "$100",
    available: true,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800"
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
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <section className="py-16 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Collection</h1>
            <p className="text-primary/60 max-w-2xl mx-auto">
              Each piece in our boutique is hand-selected for its craftsmanship and traditional beauty. 
              Limited edition rentals for the discerning woman.
            </p>
            <div className="w-24 h-1 bg-secondary mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {outfits.map((outfit) => (
              <div key={outfit.id} className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-secondary/10">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img 
                    src={outfit.image} 
                    alt={outfit.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className={outfit.available ? "bg-green-500" : "bg-red-500"}>
                      {outfit.available ? "Available" : "Booked"}
                    </Badge>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
                    <p className="text-xs tracking-[0.2em] uppercase opacity-80 mb-1">{outfit.id}</p>
                    <h3 className="text-2xl font-bold">{outfit.name}</h3>
                  </div>
                </div>
                
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-primary/40 uppercase tracking-tighter text-[10px]">Size</p>
                      <p className="font-medium">{outfit.size}</p>
                    </div>
                    <div>
                      <p className="text-primary/40 uppercase tracking-tighter text-[10px]">Color</p>
                      <p className="font-medium">{outfit.color}</p>
                    </div>
                    <div>
                      <p className="text-primary/40 uppercase tracking-tighter text-[10px]">Rental Price</p>
                      <p className="text-xl font-bold text-primary">{outfit.price}</p>
                    </div>
                    <div>
                      <p className="text-primary/40 uppercase tracking-tighter text-[10px]">Security Deposit</p>
                      <p className="font-medium">{outfit.deposit}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-secondary/10">
                    <Button 
                      className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-6 flex items-center justify-center gap-2"
                      onClick={() => window.open(`https://wa.me/1234567890?text=I'm interested in renting ${outfit.name} (${outfit.id})`, '_blank')}
                    >
                      <MessageCircle size={18} /> Book on WhatsApp
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 p-8 bg-secondary/10 rounded-3xl border border-secondary/20 flex flex-col md:flex-row items-center gap-6">
            <div className="bg-secondary p-4 rounded-full text-primary">
              <Info size={32} />
            </div>
            <div>
              <h4 className="text-xl font-bold text-primary mb-2">Don't see what you're looking for?</h4>
              <p className="text-primary/70">We are constantly adding new pieces to our collection. Contact us for a private viewing or to inquire about upcoming arrivals.</p>
            </div>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-full px-8 ml-auto">
              Inquire Now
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