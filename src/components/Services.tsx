import React from 'react';
import { Shirt, Sparkles, Wand2, Flame, Compass } from 'lucide-react';

interface ServicesProps {
  onOpenBooking: () => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenBooking }) => {
  const services = [
    {
      icon: <Shirt className="w-6 h-6 text-diamond-500" />,
      title: 'Wash & Fold',
      description: 'Daily apparel cleaning. We wash, sanitize, tumble-dry, and neatly fold your shirts, jeans, and casual garments.',
      price: '₹100 / cloth',
      popular: true,
    },
    {
      icon: <Wand2 className="w-6 h-6 text-diamond-500" />,
      title: 'Premium Dry Cleaning',
      description: 'Advanced, solvent-free care for delicate fabrics, including silks, wedding wear, and woolens.',
      price: '₹100 / cloth',
      popular: false,
    },
    {
      icon: <Flame className="w-6 h-6 text-diamond-500" />,
      title: 'Steam Pressing',
      description: 'Crease-free, immaculate finishing using specialized commercial steam boards. Perfect for office shirts and trousers.',
      price: '₹100 / cloth',
      popular: false,
    },
    {
      icon: <Compass className="w-6 h-6 text-diamond-500" />,
      title: 'Shoe & Bag Care',
      description: 'Premium cleaning and restoration for sneakers, leather boots, fabric bags, and luxury accessories.',
      price: '₹100 / cloth',
      popular: false,
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase font-extrabold tracking-widest text-diamond-600 mb-3">
            What We Do
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Diamond-Class Care for Every Fabric
          </h3>
          <p className="text-slate-500">
            We use specialized, fabric-specific detergents and state-of-the-art washing machines to keep your garments looking brand new.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative bg-diamond-card p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between ${
                service.popular 
                  ? 'border-diamond-200 shadow-md shadow-diamond-500/5 ring-2 ring-diamond-100/50' 
                  : 'border-slate-100 hover:shadow-lg hover:shadow-slate-100'
              }`}
            >
              {service.popular && (
                <span className="absolute -top-3.5 left-8 bg-diamond-600 text-white text-[10px] uppercase font-bold tracking-wider px-3.5 py-1 rounded-full shadow-sm">
                  Most Popular
                </span>
              )}

              <div>
                <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center shadow-sm mb-6">
                  {service.icon}
                </div>
                
                <h4 className="font-display text-lg font-bold text-slate-900 mb-3">
                  {service.title}
                </h4>
                
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="border-t border-slate-50 pt-5 mt-auto flex items-center justify-between">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Demo Rate</span>
                <span className="text-sm font-extrabold text-slate-900 bg-diamond-50 text-diamond-700 px-3 py-1 rounded-lg">
                  {service.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Flat Rate Note */}
        <div className="mt-12 bg-[#f8fafc] border border-slate-100 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white border border-slate-100 rounded-2xl shadow-sm text-diamond-500">
              <Sparkles className="w-6 h-6 animate-sparkle" />
            </div>
            <div className="text-left">
              <h4 className="font-bold text-slate-950 text-base">Demo Pricing Offer</h4>
              <p className="text-slate-500 text-sm mt-0.5">
                We are testing services at ₹100 base cleaning rate per cloth, plus dynamic pickup/delivery charges.
              </p>
            </div>
          </div>
          <button
            onClick={onOpenBooking}
            className="w-full md:w-auto bg-slate-900 text-white hover:bg-slate-800 px-6 py-3 rounded-full font-bold text-sm transition-all shadow-sm flex items-center justify-center gap-2"
          >
            Calculate Delivery & Book
          </button>
        </div>

      </div>
    </section>
  );
};
