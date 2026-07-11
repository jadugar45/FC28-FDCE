"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Collection", path: "/collection" },
  { name: "How it Works", path: "/how-it-works" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 20);
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const toggleMenu = useCallback(() => {
    setIsOpen((previous) => !previous);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <nav className="fixed inset-x-0 top-0 z-50">
      {/* Main navbar bar */}
      <div
        className={cn(
          "relative z-50 px-4 transition-all duration-300 md:px-8",
          scrolled || isOpen
            ? "bg-primary/95 py-3 shadow-lg backdrop-blur-lg"
            : "bg-primary/40 py-4 backdrop-blur-sm"
        )}
      >
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-6">
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="group flex shrink-0 flex-col items-center"
            aria-label="Rang Rasiya home"
          >
            <div className="flex font-cinzel text-xl font-bold uppercase tracking-[0.15em] transition-transform duration-300 group-hover:scale-105 md:text-2xl">
              <span className="text-white">RANG</span>

              <span className="text-[#e1c340]">RASIYA</span>
            </div>

            <span className="-mt-1 text-[8px] font-medium uppercase tracking-[0.38em] text-[#e1c340]/80 sm:tracking-[0.5em] md:text-[10px]">
              Heritage Boutique
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-10">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "relative py-2 font-sans-alt text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 xl:tracking-[0.25em]",
                    "after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#e1c340] after:transition-all after:duration-300 after:content-[''] hover:after:w-full",
                    isActive
                      ? "text-[#e1c340] after:w-full"
                      : "text-white/80 hover:text-white"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile and tablet menu button */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="flex shrink-0 items-center justify-center rounded-full p-2 text-white transition-colors hover:bg-white/10 active:scale-95 lg:hidden"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile and tablet navigation overlay */}
      <div
        id="mobile-navigation"
        className={cn(
          "fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-primary px-6 pt-20 transition-all duration-300 lg:hidden",
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-full opacity-0 pointer-events-none"
        )}
      >
        {NAV_LINKS.map((link, index) => {
          const isActive = location.pathname === link.path;

          return (
            <Link
              key={link.path}
              to={link.path}
              onClick={closeMenu}
              className={cn(
                "font-cinzel text-2xl uppercase tracking-[0.2em] transition-all duration-300 sm:text-3xl sm:tracking-[0.3em]",
                isActive
                  ? "text-[#e1c340]"
                  : "text-white/60 hover:text-white"
              )}
              style={{
                transitionDelay: isOpen
                  ? `${index * 60}ms`
                  : "0ms",
              }}
            >
              {link.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;