import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Truck, Clock } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#f0f7ff]/70 via-[#ffffff] to-[#f8fafc] pt-32 pb-24 lg:pt-40 lg:pb-32">
      {/* Background sparkle elements */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-diamond-100/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/10 right-1/10 w-80 h-80 bg-sky-100/40 rounded-full blur-3xl -z-10" />
      
      {/* Visual background sparkles grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Sparkle Badge */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-diamond-50 border border-diamond-100 text-diamond-700 text-xs font-semibold uppercase tracking-wider mb-6 ">
              <Sparkles className="w-4 h-4 text-diamond-500 fill-diamond-500 animate-sparkle" />
              <span className='text-l'>Premium Laundry in Vadodara</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-none mb-6">
              Prismatic Clean.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-diamond-600 via-sky-500 to-indigo-600">
                Diamond White
              </span><br />
              Freshness.
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-slate-600 max-w-2xl mb-8 leading-relaxed">
              Snow White Laundry delivers dry cleaning and laundry services right to your doorstep in Vadodara. Serving Alkapuri, Gotri, Akota, Karelibaug, Manjalpur, and surrounding localities with eco-friendly care.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              <button
                onClick={onOpenBooking}
                className="bg-diamond-600 text-white hover:bg-diamond-700 px-8 py-4 rounded-full font-bold text-base shadow-lg shadow-diamond-500/20 hover:shadow-xl hover:shadow-diamond-500/30 transition-all flex items-center justify-center gap-2 group"
              >
                <span>Book Free Pickup</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="#services"
                className="bg-white text-slate-800 hover:bg-slate-50 border border-slate-200 px-8 py-4 rounded-full font-semibold text-base transition-all text-center flex items-center justify-center gap-2"
              >
                Explore Services
              </a>
            </div>

            {/* Quick Badges */}
            <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-8 w-full">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100/50">
                  <Truck className="w-6.5 h-6.5" />
                </div>
                <div>
                  <h4 className="font-bold text-s text-slate-900 leading-none">Free Pickup</h4>
                  <p className="text-[13px] text-slate-600 mt-1">Free delivery & drop</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-50 text-amber-600 border border-amber-100/50">
                  <Clock className="w-6.5 h-6.5" />
                </div>
                <div>
                  <h4 className="font-bold text-s text-slate-900 leading-none">24h Turnaround</h4>
                  <p className="text-[13px] text-slate-600 mt-1">Superfast cleaning</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
                <div className="p-2 rounded-xl bg-diamond-50 text-diamond-600 border border-diamond-100/50">
                  <ShieldCheck className="w-6.5 h-6.5" />
                </div>
                <div>
                  <h4 className="font-bold text-s text-slate-900 leading-none">Diamond Care</h4>
                  <p className="text-[13px] text-slate-400 mt-1">Immaculate fabric care</p>
                </div>
              </div>
            </div>

          </div>

          {/* Hero Right Visual */}
          <div className="lg:col-span-5 relative flex justify-center mt-8 lg:mt-0">
            {/* Main Image Wrapper styled as a Diamond Card */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 bg-white rounded-3xl p-4 shadow-xl border border-slate-100/60 rotate-3 hover:rotate-0 transition-all duration-500 overflow-hidden flex flex-col justify-between items-center group">
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-50/50 to-white/10 opacity-70" />
              
              {/* Top Row: sparkles */}
              <div className="flex justify-between w-full z-10">
                <span className="text-xs uppercase font-extrabold tracking-widest text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                  ESTD 2026
                </span>
                <Sparkles className="w-5 h-5 text-diamond-400 animate-sparkle" />
              </div>

              {/* Middle Section: Laundry graphic simulation */}
              <div className="my-auto text-center z-10 flex flex-col items-center">
                <div className="w-24 h-24 rounded-full bg-diamond-50 flex items-center justify-center mb-4 border border-diamond-100 shadow-inner group-hover:scale-110 transition-transform">
                  <Sparkles className="w-10 h-10 text-diamond-500" />
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-900 leading-tight">Snow White</h3>
                <p className="text-xs text-slate-500 font-medium max-w-[180px] mt-1">
                  Pristine Laundry & Dry Cleaning
                </p>
              </div>

              {/* Bottom Row */}
              <div className="w-full text-center z-10 bg-slate-900 text-white rounded-2xl py-3 px-4 flex items-center justify-between border border-slate-800">
                <span className="text-xs font-medium">Free Pickup Vadodara</span>
                <span className="text-xs font-bold text-diamond-300">₹100/cloth</span>
              </div>
            </div>
            
            {/* Small Floating Card 1 */}
            <div className="absolute -top-4 -left-4 bg-white border border-slate-100 p-3 rounded-2xl shadow-lg flex items-center gap-3 animate-float">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center font-bold font-display text-sm">
                99%
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Clean Rating</p>
                <h5 className="font-bold text-xs text-slate-900">Satisfied Clients</h5>
              </div>
            </div>

            {/* Small Floating Card 2 */}
            <div className="absolute -bottom-4 -right-4 bg-white border border-slate-100 p-3.5 rounded-2xl shadow-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h5 className="font-bold text-xs text-slate-900">Eco-Friendly Solvents</h5>
                <p className="text-[10px] text-slate-400 mt-0.5">Gentle on clothes</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
