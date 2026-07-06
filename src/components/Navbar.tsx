"use client";

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collection', path: '/collection' },
    { name: 'How it Works', path: '/how-it-works' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 md:px-8 py-4",
      scrolled ? "bg-primary/95 backdrop-blur-lg py-3 shadow-lg" : "bg-transparent"
    )}>
      <div className="max-w-[1400px] mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex flex-col items-center group">
          <div className="font-cinzel text-xl md:text-2xl font-bold tracking-[0.15em] uppercase flex transition-transform duration-500 group-hover:scale-105">
            <span className="text-white">RANG</span>
            <span className="text-[#e1c340]">RASIYA</span>
          </div>
          <span className="text-[8px] md:text-[10px] tracking-[0.5em] text-[#e1c340]/80 uppercase -mt-1 font-sans-alt font-medium">
            Heritage Boutique
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-[11px] uppercase tracking-[0.25em] transition-all duration-300 font-sans-alt font-medium relative py-2",
                "after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#e1c340] after:transition-all after:duration-300 hover:after:w-full",
                location.pathname === link.path ? "text-[#e1c340] after:w-full" : "text-white/70 hover:text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-white p-2 transition-transform active:scale-90"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={cn(
        "fixed inset-0 bg-primary z-[-1] flex flex-col items-center justify-center space-y-8 transition-all duration-700 md:hidden",
        isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
      )}>
        {navLinks.map((link, i) => (
          <Link
            key={link.path}
            to={link.path}
            onClick={() => setIsOpen(false)}
            className={cn(
              "text-2xl uppercase tracking-[0.3em] font-cinzel transition-all duration-500",
              location.pathname === link.path ? "text-[#e1c340]" : "text-white/50"
            )}
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;