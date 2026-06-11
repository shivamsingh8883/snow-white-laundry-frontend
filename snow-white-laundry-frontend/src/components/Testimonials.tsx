import React from 'react';
import { Star, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: 'Aditi Patel',
      locality: 'Alkapuri, Vadodara',
      content: 'I sent my heavy wedding lehenga and designer sarees to Snow White Laundry for dry cleaning. The clothes came back looking absolutely brand new, smelling fresh, and in premium hanger packaging. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Vikram Shah',
      locality: 'Gotri, Vadodara',
      content: 'Super convenient service. I just select how many clothes I have on the app, schedule a pickup, and the rider collects it from my apartment. The 24-hour delivery is exceptionally fast, and the ironing quality is top notch.',
      rating: 5,
    },
    {
      name: 'Megha Amin',
      locality: 'Akota, Vadodara',
      content: 'I love their transparent flat pricing. Calculated exactly ₹209 for my regular load and delivery charge. No hidden fees. The eco-friendly cleaning is gentle on fabrics, and their customer support is very polite.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-white border-t border-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase font-extrabold tracking-widest text-diamond-600 mb-3">
            Testimonials
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Loved by Residents in Vadodara
          </h3>
          <p className="text-slate-500">
            Hear from our satisfied customers who experience diamond-clean freshness every day.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-slate-100">
                <Quote className="w-10 h-10 fill-current" />
              </div>

              <div>
                {/* Rating */}
                <div className="flex items-center gap-1 text-amber-400 mb-5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-slate-650 text-sm italic leading-relaxed mb-6 text-left">
                  "{review.content}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="border-t border-slate-50 pt-5 text-left">
                <h4 className="font-bold text-slate-900 text-sm">{review.name}</h4>
                <p className="text-[11px] text-slate-400 font-semibold mt-0.5">{review.locality}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
