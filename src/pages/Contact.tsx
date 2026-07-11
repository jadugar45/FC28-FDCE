"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { MessageCircle, Instagram, MapPin, Clock, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const whatsappUrl = "https://wa.me/15482554545?text=Hi%20RangRasiya!%20%F0%9F%91%8B%20I'm%20interested%20in%20your%20Chaniya%20Choli%20collection.%20Could%20you%20please%20help%20me%20with%20the%20available%20options%3F";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-secondary text-[10px] uppercase tracking-[0.5em] font-bold">Reach Out</span>
            <h1 className="text-4xl md:text-5xl font-bold text-primary mt-4 mb-4">Get in Touch</h1>
            <p className="text-primary/60">We'd love to help you find your perfect Navratri outfit.</p>
            <div className="w-24 h-1 bg-secondary mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-secondary/10 space-y-8">
                <h3 className="text-2xl font-bold text-primary mb-6">Contact Details</h3>
                
                <div className="flex items-start gap-6">
                  <div className="bg-secondary/10 p-4 rounded-2xl text-secondary">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-primary/40 font-bold mb-1">WhatsApp</p>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-xl font-medium hover:text-secondary transition-colors">+1 548 255 4545</a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="bg-secondary/10 p-4 rounded-2xl text-secondary">
                    <Instagram size={24} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-primary/40 font-bold mb-1">Instagram</p>
                    <a href="https://www.instagram.com/rangrasiyaofficial" target="_blank" rel="noopener noreferrer" className="text-xl font-medium hover:text-secondary transition-colors">@rangrasiyaofficial</a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="bg-secondary/10 p-4 rounded-2xl text-secondary">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-primary/40 font-bold mb-1">Pickup Location</p>
                    <p className="text-xl font-medium">Kitchener, Waterloo, Cambridge</p>
                    <p className="text-sm text-primary/50 mt-1">Full address provided upon booking confirmation.</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary text-background p-10 rounded-[3rem] relative overflow-hidden">
                <div className="mandala-bg absolute inset-0" />
                <div className="relative z-10 flex flex-col items-center text-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-[#e1c340]/10 border border-[#e1c340]/40 flex items-center justify-center">
                    <MessageCircle size={28} className="text-[#e1c340]" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Tap to Book</h4>
                    <p className="text-background/70 mb-6 max-w-sm">Instantly open a chat with us on WhatsApp to check availability and book your outfit.</p>
                    <Button 
                      className="bg-secondary hover:bg-secondary/90 text-primary font-bold rounded-full px-10 py-6 uppercase tracking-widest text-xs"
                      onClick={() => window.open(whatsappUrl, '_blank')}
                    >
                      Open WhatsApp
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* CSS-only decorative panel replacing the map/image */}
            <div className="h-full min-h-[500px] rounded-[3rem] border border-secondary/20 overflow-hidden relative bg-primary flex items-center justify-center p-12">
              <div className="mandala-bg absolute inset-0 opacity-[0.08]" />
              <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary to-secondary/20" />
              
              <div className="relative z-10 text-center space-y-8">
                <div className="w-20 h-20 mx-auto rounded-full bg-[#e1c340]/10 border border-[#e1c340]/40 flex items-center justify-center">
                  <Sparkles size={32} className="text-[#e1c340]" />
                </div>
                <div className="flex items-center justify-center gap-4">
                  <div className="w-8 h-[1px] bg-[#e1c340]" />
                  <span className="text-[#e1c340] text-[10px] uppercase tracking-[0.5em] font-sans-alt font-bold">Private Viewing</span>
                  <div className="w-8 h-[1px] bg-[#e1c340]" />
                </div>

                <div className="bg-white/95 backdrop-blur-sm p-8 rounded-3xl max-w-sm mx-auto">
                  <h4 className="text-2xl font-bold text-primary mb-4">Visit Our Home Boutique</h4>
                  <p className="text-primary/70 mb-6">We offer private viewing appointments for serious inquiries. Book your slot via WhatsApp.</p>
                  <div className="flex items-center justify-center gap-2 text-secondary font-bold">
                    <Clock size={18} /> By Appointment Only
                  </div>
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

export default Contact;