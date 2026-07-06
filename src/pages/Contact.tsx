"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { MessageCircle, Phone, Instagram, MapPin, QrCode } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Get in Touch</h1>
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
                    <a href="https://wa.me/1234567890" className="text-xl font-medium hover:text-secondary transition-colors">+1 (234) 567-890</a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="bg-secondary/10 p-4 rounded-2xl text-secondary">
                    <Instagram size={24} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-primary/40 font-bold mb-1">Instagram</p>
                    <a href="https://instagram.com" className="text-xl font-medium hover:text-secondary transition-colors">@rangrastiya</a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="bg-secondary/10 p-4 rounded-2xl text-secondary">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-primary/40 font-bold mb-1">Pickup Location</p>
                    <p className="text-xl font-medium">Cambridge, Ontario (N1R Area)</p>
                    <p className="text-sm text-primary/50 mt-1">Full address provided upon booking confirmation.</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary text-background p-10 rounded-[3rem] relative overflow-hidden">
                <div className="mandala-bg absolute inset-0" />
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                  <div className="bg-white p-4 rounded-2xl">
                    <QrCode size={120} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Scan to Book</h4>
                    <p className="text-background/70 mb-4">Scan this QR code to instantly open a chat with us on WhatsApp.</p>
                    <Button className="bg-secondary hover:bg-secondary/90 text-primary font-bold rounded-full">
                      Open WhatsApp
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Map / Image Placeholder */}
            <div className="h-full min-h-[500px] bg-secondary/5 rounded-[3rem] border border-secondary/20 overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1524492459426-03029606294f?auto=format&fit=crop&q=80&w=1000" 
                alt="Boutique Interior" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-primary/20 flex items-center justify-center p-12 text-center">
                <div className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl max-w-sm">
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

import { Clock } from 'lucide-react';

export default Contact;