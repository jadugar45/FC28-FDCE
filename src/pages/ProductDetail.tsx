"use client";

import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, MessageCircle, ArrowLeft } from 'lucide-react';

// Eagerly import every image inside every outfit folder in Website/
const imageModules = import.meta.glob('../../Website/*/*.png', { eager: true, import: 'default' }) as Record<string, string>;

// Build a map: { "BB-KTC-052": ["/path/1.png", "/path/2.png", ...], ... }
const outfitImages: Record<string, string[]> = {};

Object.entries(imageModules).forEach(([path, src]) => {
  // path looks like: ../../Website/BB-KTC-052/3.png
  const match = path.match(/Website\/([^/]+)\/(\d+)\.png$/);
  if (match) {
    const [, code, num] = match;
    if (!outfitImages[code]) outfitImages[code] = [];
    outfitImages[code][parseInt(num, 10) - 1] = src;
  }
});

// Name lookup by item code
const outfitNames: Record<string, string> = {
  "BB-KTC-052": "Royal Kutchi",
  "BB-PTC-049": "Gamthi Resham",
  "GR-FLR-067": "Rasika Kalamkari",
  "RO-PTC-003": "Rajwadi Maya",
  "RR-GMT-022": "Rajkumari Dhoti",
  "RR-MRR-042": "Gamthi Maroon",
  "RR-PTC-026": "Zardozi Resham",
  "RW-MRR-002": "Kutchi Abhala",
  "RW-PTC-056": "Noor Gamthi",
  "WB-MRR-007": "Patch Kalakari",
  "WB-PTC-037": "Indigo Eclipse",
  "WW-PTC-021": "Lucknowi Charm",
};

const customWhatsAppUrl = "https://wa.me/15482554545";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [activeIndex, setActiveIndex] = useState(0);

  const images = id ? (outfitImages[id] || []).filter(Boolean) : [];
  const name = id ? outfitNames[id] || id : '';

  if (!id || images.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <div className="flex-1 flex items-center justify-center pt-32 px-6 text-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold text-primary">Piece Not Found</h1>
            <p className="text-primary/60">We couldn't find images for this item.</p>
            <Button asChild className="bg-primary hover:bg-secondary text-white rounded-full px-8 py-6">
              <Link to="/collection">Back to Collection</Link>
            </Button>
          </div>
        </div>
        <Footer />
        <WhatsAppButton />
      </div>
    );
  }

  const goPrev = () => setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const goNext = () => setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  const whatsappMessage = `Hello RangRasiya! I'm interested in the Chaniya Choli (${name} - ${id}). Could you please share its availability and booking details? Thank you!`;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <section className="pt-32 md:pt-40 pb-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Back link */}
          <Link
            to="/collection"
            className="inline-flex items-center gap-2 text-primary/60 hover:text-secondary transition-colors text-[11px] uppercase tracking-[0.25em] font-sans-alt font-bold mb-10"
          >
            <ArrowLeft size={14} /> Back to Collection
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Amazon-style gallery: big image + thumbnail strip */}
            <div className="space-y-4">
              <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden luxury-shadow bg-white">
                <img
                  src={images[activeIndex]}
                  alt={`${name} - view ${activeIndex + 1}`}
                  className="w-full h-full object-cover"
                />

                {images.length > 1 && (
                  <>
                    <button
                      onClick={goPrev}
                      aria-label="Previous image"
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-primary rounded-full p-2 shadow-lg transition-all"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={goNext}
                      aria-label="Next image"
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-primary rounded-full p-2 shadow-lg transition-all"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail strip */}
              {images.length > 1 && (
                <div className="flex gap-3 justify-center flex-wrap">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIndex(i)}
                      className={`w-16 h-20 md:w-20 md:h-24 rounded-xl overflow-hidden border-2 transition-all ${
                        activeIndex === i ? 'border-secondary' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`${name} thumbnail ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details + Contact */}
            <div className="space-y-8 lg:pt-4">
              <div className="space-y-3">
                <span className="text-secondary text-[10px] uppercase tracking-[0.5em] font-bold">Heritage Ensemble</span>
                <h1 className="text-4xl md:text-5xl font-bold text-primary">{name}</h1>
                <p className="text-primary/40 text-sm uppercase tracking-[0.2em] font-sans-alt font-bold">{id}</p>
                <p className="text-primary/50 text-lg font-light leading-relaxed">
                  A handpicked piece from our curated 2026 collection. Contact us on WhatsApp for pricing, sizing, and availability.
                </p>
              </div>

              <div className="bg-white rounded-[2rem] p-8 luxury-shadow border border-secondary/10 space-y-6">
                <h3 className="text-lg font-bold text-primary uppercase tracking-widest text-sm">Book This Piece</h3>
                <p className="text-primary/60 leading-relaxed">
                  Message us directly on WhatsApp with the item code above to check availability and reserve your rental dates.
                </p>
                <Button
                  className="w-full bg-[#25D366] hover:bg-[#1ebe5b] text-white font-bold rounded-full px-8 py-6 uppercase tracking-widest text-xs flex items-center justify-center gap-2"
                  onClick={() => window.open(`${customWhatsAppUrl}?text=${encodeURIComponent(whatsappMessage)}`, '_blank')}
                >
                  <MessageCircle size={18} /> Contact on WhatsApp
                </Button>
              </div>

           <div className="pt-6 border-t border-secondary/10">
  	      <div className="space-y-1">
                <p className="text-[9px] uppercase tracking-widest text-primary/40 font-bold">
                Item Code
                </p>
              <p className="text-sm font-medium text-primary/70">{id}</p>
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

export default ProductDetail;