import React from 'react';
import { CalendarRange, Truck, GlassWater, Shirt } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <CalendarRange className="w-6 h-6 text-diamond-500" />,
      stepNum: '01',
      title: 'Schedule Pickup',
      description: 'Book a convenient pickup slot using our simple online booking modal.',
    },
    {
      icon: <Truck className="w-6 h-6 text-diamond-500" />,
      stepNum: '02',
      title: 'We Collect',
      description: 'Our rider collects your dirty laundry from your doorstep in Vadodara.',
    },
    {
      icon: <GlassWater className="w-6 h-6 text-diamond-500" />,
      stepNum: '03',
      title: 'Immaculate Clean',
      description: 'Clothes are cleaned, dry-cleaned, or steam pressed using eco-friendly solvents.',
    },
    {
      icon: <Shirt className="w-6 h-6 text-diamond-500" />,
      stepNum: '04',
      title: 'Diamond Delivery',
      description: 'Immaculately packed and folded garments are delivered back to you within 24-48h.',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white border-t border-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase font-extrabold tracking-widest text-diamond-600 mb-3">
            Our Process
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            How Snow White Laundry Works
          </h3>
          <p className="text-slate-500">
            Enjoy premium laundry service without stepping outside. We take care of everything.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center p-6 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
              {/* Stepper number badge */}
              <span className="absolute -top-3 -right-3 bg-diamond-50 text-diamond-700 font-display font-extrabold text-xs px-2.5 py-1 rounded-lg border border-diamond-100">
                {step.stepNum}
              </span>

              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-diamond-50/70 border border-diamond-100/50 flex items-center justify-center shadow-inner mb-6">
                {step.icon}
              </div>

              {/* Title & Description */}
              <h4 className="font-display text-lg font-bold text-slate-900 mb-2">
                {step.title}
              </h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
