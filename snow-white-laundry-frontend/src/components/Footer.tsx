import React from 'react';
import { Sparkles, Phone, Mail, MapPin, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-350 border-t border-slate-800 text-left pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-slate-800">
          {/* Column 1: Brand info */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-diamond-500 text-white p-2 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 animate-sparkle" />
              </div>
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                SNOW <span className="text-diamond-400">WHITE</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Vadodara's premium diamond-care laundry and dry-cleaning service.
              Serving homeowners and professionals across Alkapuri, Gotri,
              Akota, and beyond.
            </p>
            <div className="flex flex-col gap-2.5 mt-2">
              <div className="flex items-center gap-2.5 text-xs text-slate-400">
                <Clock className="w-4 h-4 text-diamond-400" />
                <span>Operating Hours: 08:00 AM - 09:00 PM (Everyday)</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Explore
            </h4>
            <div className="flex flex-col gap-2.5 text-sm text-slate-400">
              <a
                href="#services"
                className="hover:text-white transition-colors"
              >
                Services
              </a>
              <a
                href="#how-it-works"
                className="hover:text-white transition-colors"
              >
                How It Works
              </a>
              <a
                href="#dashboard"
                className="hover:text-white transition-colors"
              >
                Track Your Order
              </a>
              <a href="#faq" className="hover:text-white transition-colors">
                FAQs
              </a>
            </div>
          </div>

          {/* Column 3: Contact details */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-2">
              Get in Touch
            </h4>
            <div className="flex flex-col gap-3.5 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-diamond-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Radha Krishna Building, Marimatas Corner, Palace Rd, near
                  Market CrossRoad, Vadodara, Gujarat 390001
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-diamond-400 flex-shrink-0" />
                <span>+91 99249 24551</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-diamond-400 flex-shrink-0" />
                <span>support@snowwhitelaundry.in</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright details */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-slate-500">
          <span>
            &copy; {new Date().getFullYear()} Snow White Laundry. All rights
            reserved.
          </span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-slate-400 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
