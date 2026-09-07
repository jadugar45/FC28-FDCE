"use client";

import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, MessageCircle, ArrowLeft, Flame, Sparkles, Tag } from 'lucide-react';

const imageModules = import.meta.glob('../../Website/*/*.png', { eager: true, import: 'default' }) as Record<string, string>;

const outfitImages: Record<string, string[]> = {};

Object.entries(imageModules).forEach(([path, src]) => {
  const match = path.match(/Website\/([^/]+)\/(\d+)\.png$/);
  if (match) {
    const [, code, num] = match;
    if (!outfitImages[code]) outfitImages[code] = [];
    outfitImages[code][parseInt(num, 10) - 1] = src;
  }
});

const outfitDetails: Record<string, { name: string; price: string; originalPrice: string; onSale: boolean; trending: boolean }> = {
  "BB-KTC-052": { name: "Royal Kutchi", price: "$45", originalPrice: "$55", onSale: true, trending: false },
  "BB-PTC-049": { name: "Gamthi Resham", price: "$30", originalPrice: "$45", onSale: true, trending: false },
  "GR-FLR-067": { name: "Rasika Kalamkari", price: "$45", originalPrice: "$60", onSale: true, trending: false },
  "RO-PTC-003": { name: "Rajwadi Maya", price: "$30", originalPrice: "$45", onSale: true, trending: false },
  "RR-GMT-022": { name: "Rajkumari Dhoti", price: "$40", originalPrice: "$50", onSale: true, trending: false },
  "RR-MRR-042": { name: "Gamthi Mehroon", price: "$55", originalPrice: "$55", onSale: false, trending: true },
  "RR-PTC-026": { name: "Zardozi Resham", price: "$45", originalPrice: "$60", onSale: true, trending: false },
  "RW-MRR-002": { name: "Kutchi Abhala", price: "$45", originalPrice: "$55", onSale: true, trending: false },
  "RW-PTC-056": { name: "Noor Gamthi", price: "$40", originalPrice: "$55", onSale: true, trending: false },
  "WB-MRR-007": { name: "Patch Kalakari", price: "$40", originalPrice: "$45", onSale: true, trending: false },
  "WB-PTC-037": { name: "Indigo Eclipse", price: "$30", originalPrice: "$45", onSale: true, trending: false },
  "WW-PTC-021": { name: "Lucknowi Charm", price: "$50", originalPrice: "$50", onSale: false, trending: true },
};

const customWhatsAppUrl = "https://wa.me/15482554545";

const getDiscountPercent = (price: string, originalPrice: string) => {
  const p = parseFloat(price.replace('$', ''));
  const o = parseFloat(originalPrice.replace('$', ''));
  if (!o || o <= p) return 0;
  return Math.round(((o - p) / o) * 100);
};

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [activeIndex, setActiveIndex] = useState(0);

  const images = id ? (outfitImages[id] || []).filter(Boolean) : [];
  const details = id ? outfitDetails[id] : undefined;
  const name = details?.name || id || '';
  const price = details?.price || '';
  const originalPrice = details?.originalPrice || '';
  const onSale = details?.onSale || false;
  const trending = details?.trending || false;
  const discountPercent = onSale ? getDiscountPercent(price, originalPrice) : 0;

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
          <Link
            to="/collection"
            className="inline-flex items-center gap-2 text-primary/60 hover:text-secondary transition-colors text-[11px] uppercase tracking-[0.25em] font-sans-alt font-bold mb-10"
          >
            <ArrowLeft size={14} /> Back to Collection
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden luxury-shadow bg-white">
                <img
                  src={images[activeIndex]}
                  alt={`${name} - view ${activeIndex + 1}`}
                  className="w-full h-full object-cover"
                />

                {/* Flashy corner ribbon for sale */}
                {onSale && discountPercent > 0 && (
                  <div className="absolute top-6 -left-2 z-10">
                    <div className="relative bg-gradient-to-r from-red-500 to-red-600 text-white font-black text-sm px-6 py-2 shadow-lg animate-pulse">
                      -{discountPercent}% OFF
                      <div className="absolute -left-1 top-full w-0 h-0 border-t-[6px] border-t-red-800 border-l-[6px] border-l-transparent" />
                    </div>
                  </div>
                )}

                {/* Trending glow badge */}
                {trending && (
                  <div className="absolute top-6 right-6 z-10">
                    <div className="flex items-center gap-1.5 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-primary font-black text-xs uppercase tracking-widest px-4 py-2 rounded-full shadow-[0_0_20px_rgba(251,191,36,0.6)]">
                      <Flame size={14} className="animate-pulse" /> Top Trending
                    </div>
                  </div>
                )}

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
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-secondary text-[10px] uppercase tracking-[0.5em] font-bold">Heritage Ensemble</span>
                  {onSale && (
                    <span className="inline-flex items-center gap-1 bg-gradient-to-r from-red-500 to-red-600 text-white text-[10px] uppercase tracking-widest font-black px-3 py-1.5 rounded-full shadow-md animate-pulse">
                      <Tag size={11} /> Flash Sale
                    </span>
                  )}
                  {trending && (
                    <span className="inline-flex items-center gap-1 bg-gradient-to-r from-amber-400 to-yellow-500 text-primary text-[10px] uppercase tracking-widest font-black px-3 py-1.5 rounded-full shadow-[0_0_15px_rgba(251,191,36,0.5)]">
                      <Sparkles size={11} /> Top Trending
                    </span>
                  )}
                </div>
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <h1 className="text-4xl md:text-5xl font-bold text-primary">{name}</h1>
                  <div className="text-right">
                    {onSale && (
                      <div className="flex items-center gap-2 justify-end">
                        <p className="text-lg text-primary/40 line-through">{originalPrice}</p>
                        {discountPercent > 0 && (
                          <span className="bg-red-100 text-red-600 text-xs font-black px-2 py-0.5 rounded">
                            SAVE {discountPercent}%
                          </span>
                        )}
                      </div>
                    )}
                    <p className={`text-3xl md:text-4xl font-black ${onSale ? 'text-red-600' : 'text-primary'}`}>
                      {price}
                    </p>
                  </div>
                </div>
                <p className="text-primary/40 text-sm uppercase tracking-[0.2em] font-sans-alt font-bold">{id}</p>
                <p className="text-primary/50 text-lg font-light leading-relaxed">
                  A handpicked piece from our curated 2026 collection. Contact us on WhatsApp for sizing and availability.
                </p>
              </div>

              <div className={`rounded-[2rem] p-8 luxury-shadow border space-y-6 ${onSale ? 'bg-gradient-to-br from-red-50 to-white border-red-200' : 'bg-white border-secondary/10'}`}>
                <h3 className="text-lg font-bold text-primary uppercase tracking-widest text-sm flex items-center gap-2">
                  {onSale && <Tag size={16} className="text-red-500" />}
                  Book This Piece
                </h3>
                <p className="text-primary/60 leading-relaxed">
                  Message us directly on WhatsApp with the item code above to check availability and reserve your rental dates.
                </p>
                <Button
                  className="w-full bg-[#25D366] hover:bg-[#1ebe5b] text-white font-bold rounded-full px-8 py-6 uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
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