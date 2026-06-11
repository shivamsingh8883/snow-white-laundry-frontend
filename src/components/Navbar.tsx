import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-100 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="relative">
              <div className="bg-diamond-500 text-white p-2 rounded-xl shadow-md shadow-diamond-100 flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-white animate-sparkle" />
              </div>
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-sky-300 rounded-full animate-ping" />
            </div>
            <div>
              <span className="font-display text-4xl font-extrabold tracking-tight text-slate-900">
                SNOW <span className="text-diamond-500">WHITE</span>
              </span>
              <p>
              <span className=" text-l uppercase tracking-widest text-slate-400 font-semibold leading-none">
                Laundry Service
              </span>
              <span className=" text-l uppercase tracking-widest text-slate-400 font-semibold leading-none pl-1">
                SINCE 1955
              </span>
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#services"
              className="text-sm font-medium text-slate-600 hover:text-diamond-600 transition-colors"
            >
              Services
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-medium text-slate-600 hover:text-diamond-600 transition-colors"
            >
              How It Works
            </a>
            <a
              href="#dashboard"
              className="text-sm font-medium text-slate-600 hover:text-diamond-600 transition-colors flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              Track Order
            </a>
            <a
              href="#faq"
              className="text-sm font-medium text-slate-600 hover:text-diamond-600 transition-colors"
            >
              FAQs
            </a>
          </div>

          {/* Booking Button (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onOpenBooking}
              className="bg-slate-900 text-white hover:bg-slate-800 px-5 py-2.5 rounded-full font-medium text-sm transition-all shadow-sm shadow-slate-900/10 hover:shadow-md flex items-center gap-2"
            >
              Book Free Pickup
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 p-2 focus:outline-none"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-lg px-4 py-6 flex flex-col gap-4 animate-fadeIn">
          <a
            href="#services"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-slate-700 hover:text-diamond-600 py-1 border-b border-slate-50"
          >
            Services
          </a>
          <a
            href="#how-it-works"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-slate-700 hover:text-diamond-600 py-1 border-b border-slate-50"
          >
            How It Works
          </a>
          <a
            href="#dashboard"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-slate-700 hover:text-diamond-600 py-1 border-b border-slate-50 flex items-center gap-2"
          >
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            Track Order
          </a>
          <a
            href="#faq"
            onClick={() => setIsOpen(false)}
            className="text-base font-semibold text-slate-700 hover:text-diamond-600 py-1 border-b border-slate-50"
          >
            FAQs
          </a>
          <button
            onClick={() => {
              setIsOpen(false);
              onOpenBooking();
            }}
            className="w-full bg-diamond-600 text-white hover:bg-diamond-700 py-3 rounded-xl font-bold text-center mt-2 flex items-center justify-center gap-2 shadow-md shadow-diamond-100"
          >
            Book Free Pickup
          </button>
        </div>
      )}
    </nav>
  );
};
