"use client";

import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-background py-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold tracking-widest uppercase">Rang Rastiya</h3>
          <p className="text-background/70 max-w-xs leading-relaxed">
            Authentic Gujarati Chaniya Choli rentals for Navratri and Garba celebrations in Ontario.
          </p>
        </div>
        
        <div className="space-y-4">
          <h4 className="text-secondary uppercase tracking-widest text-sm font-bold">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link to="/collection" className="hover:text-secondary transition-colors">Collection</Link></li>
            <li><Link to="/how-it-works" className="hover:text-secondary transition-colors">How it Works</Link></li>
            <li><Link to="/about" className="hover:text-secondary transition-colors">Our Story</Link></li>
            <li><Link to="/contact" className="hover:text-secondary transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-secondary uppercase tracking-widest text-sm font-bold">Connect</h4>
          <div className="flex flex-col space-y-3">
            <a href="https://instagram.com" className="flex items-center gap-2 hover:text-secondary transition-colors">
              <Instagram size={18} /> @rangrastiya
            </a>
            <a href="tel:+1234567890" className="flex items-center gap-2 hover:text-secondary transition-colors">
              <Phone size={18} /> +1 (Ontario)
            </a>
            <div className="flex items-center gap-2 text-background/70">
              <MapPin size={18} /> Cambridge, Kitchener, Waterloo & GTA
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-background/10 text-center text-xs tracking-widest text-background/40 uppercase">
        © {new Date().getFullYear()} Rang Rastiya Boutique. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;