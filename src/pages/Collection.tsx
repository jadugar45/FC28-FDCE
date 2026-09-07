"use client";

import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Info, ArrowUpRight, Images, Flame, Tag, Sparkles } from 'lucide-react';

// Import thumbnail (image 1) from each outfit folder in the Website folder at project root
import bbKtc052 from '../../Website/BB-KTC-052/1.png';
import bbPtc049 from '../../Website/BB-PTC-049/1.png';
import grFlr067 from '../../Website/GR-FLR-067/1.png';
import roPtc003 from '../../Website/RO-PTC-003/1.png';
import rrGmt022 from '../../Website/RR-GMT-022/1.png';
import rrMrr042 from '../../Website/RR-MRR-042/1.png';
import rrPtc026 from '../../Website/RR-PTC-026/1.png';
import rwMrr002 from '../../Website/RW-MRR-002/1.png';
import rwPtc056 from '../../Website/RW-PTC-056/1.png';
import wbMrr007 from '../../Website/WB-MRR-007/1.png';
import wbPtc037 from '../../Website/WB-PTC-037/1.png';
import wwPtc021 from '../../Website/WW-PTC-021/1.png';

const outfits = [
  { id: "BB-KTC-052", name: "Royal Kutchi", fit: "Custom Fit Available", price: "$45", originalPrice: "$55", onSale: true, trending: false, available: true, image: bbKtc052 },
  { id: "BB-PTC-049", name: "Gamthi Resham", fit: "Custom Fit Available", price: "$30", originalPrice: "$45", onSale: true, trending: false, available: true, image: bbPtc049 },
  { id: "GR-FLR-067", name: "Rasika Kalamkari", fit: "Custom Fit Available", price: "$45", originalPrice: "$60", onSale: true, trending: false, available: true, image: grFlr067 },
  { id: "RO-PTC-003", name: "Rajwadi Maya", fit: "Custom Fit Available", price: "$30", originalPrice: "$45", onSale: true, trending: false, available: true, image: roPtc003 },
  { id: "RR-GMT-022", name: "Rajkumari Dhoti", fit: "Custom Fit Available", price: "$40", originalPrice: "$50", onSale: true, trending: false, available: true, image: rrGmt022 },
  { id: "RR-MRR-042", name: "Gamthi Mehroon", fit: "Custom Fit Available", price: "$55", originalPrice: "$55", onSale: false, trending: true, available: true, image: rrMrr042 },
  { id: "RR-PTC-026", name: "Zardozi Resham", fit: "Custom Fit Available", price: "$45", originalPrice: "$60", onSale: true, trending: false, available: true, image: rrPtc026 },
  { id: "RW-MRR-002", name: "Kutchi Abhala", fit: "Custom Fit Available", price: "$45", originalPrice: "$55", onSale: true, trending: false, available: true, image: rwMrr002 },
  { id: "RW-PTC-056", name: "Noor Gamthi", fit: "Custom Fit Available", price: "$40", originalPrice: "$55", onSale: true, trending: false, available: true, image: rwPtc056 },
  { id: "WB-MRR-007", name: "Patch Kalakari", fit: "Custom Fit Available", price: "$40", originalPrice: "$45", onSale: true, trending: false, available: true, image: wbMrr007 },
  { id: "WB-PTC-037", name: "Indigo Eclipse", fit: "Custom Fit Available", price: "$30", originalPrice: "$45", onSale: true, trending: false, available: true, image: wbPtc037 },
  { id: "WW-PTC-021", name: "Lucknowi Charm", fit: "Custom Fit Available", price: "$50", originalPrice: "$50", onSale: false, trending: true, available: true, image: wwPtc021 }
];

const getDiscountPercent = (price: string, originalPrice: string) => {
  const p = parseFloat(price.replace('$', ''));
  const o = parseFloat(originalPrice.replace('$', ''));
  if (!o || o <= p) return 0;
  return Math.round(((o - p) / o) * 100);
};

const Collection = () => {
  const customWhatsAppUrl = "https://wa.me/15482554545";

  const getWhatsAppMessage = (outfitName: string, outfitId: string) =>
    `Hello RangRasiya! 👋 I'm interested in the Chaniya Choli (${outfitName} - ${outfitId}). Could you please share its availability and booking details? Thank you!`;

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
            {outfits.map((outfit) => {
              const discountPercent = outfit.onSale ? getDiscountPercent(outfit.price, outfit.originalPrice) : 0;

              return (
                <div key={outfit.id} className="group flex flex-col space-y-6">
                  <Link to={`/collection/${outfit.id}`} className="relative aspect-[3/4] overflow-hidden rounded-[2.5rem] luxury-shadow block">
                    <img 
                      src={outfit.image} 
                      alt={outfit.name} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />

                    {/* Flashy corner ribbon for sale */}
                    {outfit.onSale && discountPercent > 0 && (
                      <div className="absolute top-6 -left-2 z-10">
                        <div className="relative bg-gradient-to-r from-red-500 to-red-600 text-white font-black text-xs px-5 py-1.5 shadow-lg animate-pulse">
                          -{discountPercent}% OFF
                          <div className="absolute -left-1 top-full w-0 h-0 border-t-[5px] border-t-red-800 border-l-[5px] border-l-transparent" />
                        </div>
                      </div>
                    )}

                    {/* Trending glow badge */}
                    {outfit.trending && (
                      <div className="absolute top-6 left-6 z-10">
                        <div className="flex items-center gap-1 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-primary font-black text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full shadow-[0_0_15px_rgba(251,191,36,0.6)]">
                          <Flame size={12} className="animate-pulse" /> Trending
                        </div>
                      </div>
                    )}

                    <div className="absolute top-6 right-6">
                      <Badge className={outfit.available ? "bg-green-500/90 backdrop-blur-md" : "bg-red-500/90 backdrop-blur-md"}>
                        {outfit.available ? "Available" : "Reserved"}
                      </Badge>
                    </div>

                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                      <span className="bg-white text-primary rounded-full px-8 py-3 font-bold uppercase tracking-widest text-xs transition-all duration-500 translate-y-4 group-hover:translate-y-0 flex items-center gap-2">
                        <Images size={14} /> View All Images
                      </span>
                    </div>
                  </Link>
                  
                  <div className="space-y-4 px-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      {outfit.onSale && (
                        <span className="inline-flex items-center gap-1 bg-gradient-to-r from-red-500 to-red-600 text-white text-[9px] uppercase tracking-widest font-black px-2.5 py-1 rounded-full shadow-md animate-pulse">
                          <Tag size={10} /> Flash Sale
                        </span>
                      )}
                      {outfit.trending && (
                        <span className="inline-flex items-center gap-1 bg-gradient-to-r from-amber-400 to-yellow-500 text-primary text-[9px] uppercase tracking-widest font-black px-2.5 py-1 rounded-full shadow-[0_0_10px_rgba(251,191,36,0.5)]">
                          <Sparkles size={10} /> Top Trending
                        </span>
                      )}
                    </div>

                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-secondary font-bold mb-1">{outfit.id}</p>
                        <h3 className="text-2xl font-bold text-primary group-hover:text-secondary transition-colors duration-300">{outfit.name}</h3>
                      </div>
                      <div className="text-right">
                        {outfit.onSale && (
                          <div className="flex items-center gap-1.5 justify-end">
                            <p className="text-sm text-primary/40 line-through">{outfit.originalPrice}</p>
                            {discountPercent > 0 && (
                              <span className="bg-red-100 text-red-600 text-[10px] font-black px-1.5 py-0.5 rounded">
                                -{discountPercent}%
                              </span>
                            )}
                          </div>
                        )}
                        <p className={`text-2xl font-black ${outfit.onSale ? 'text-red-600' : 'text-primary'}`}>
                          {outfit.price}
                        </p>
                      </div>
                    </div>
                    
                    <div className="py-4 border-y border-secondary/10">
                      <p className="text-[9px] uppercase tracking-widest text-primary/40 font-bold">Fit</p>
                      <p className="text-sm font-medium text-primary/70">{outfit.fit}</p>
                    </div>

                    <Button 
                      asChild
                      variant="ghost"
                      className="w-full group/btn flex items-center justify-between text-primary/60 hover:text-primary p-0 h-auto"
                    >
                      <Link to={`/collection/${outfit.id}`}>
                        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">View All Images</span>
                        <ArrowUpRight size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </div>
              );
            })}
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