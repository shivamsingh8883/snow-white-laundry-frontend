import React from 'react';
import { HelpCircle } from 'lucide-react';

export const FAQ: React.FC = () => {
  const faqs = [
    {
      q: 'How does the pickup and drop pricing work?',
      a: 'We calculate pricing on two simple rules: 1) Clothes Count Service Charge: under 10 clothes is ₹50 (+ 18% GST), 10 or more clothes is ₹80 (+ 18% GST). 2) Distance Delivery Surcharge: under 6 km is ₹50, and 6 km or more is ₹100. This is added to our base laundry cleaning fee of ₹100 per cloth.',
    },
    {
      q: 'What localities in Vadodara do you serve?',
      a: 'We serve all major localities in Vadodara including Alkapuri, Gotri, Akota, Karelibaug, Manjalpur, Fatehgunj, Sama, Vasna, and Waghodia Road. Pickup and drop pricing is calculated based on simulated distance from our central processing unit.',
    },
    {
      q: 'Do you clean delicate clothes like silk sarees or woolen coats?',
      a: 'Yes! Our dry cleaning service is designed specifically for delicate fabrics. We use soft, eco-friendly solvents and low temperatures to prevent shrinkage, fading, and damage to embroidery or lace.',
    },
    {
      q: 'What is your turnaround time?',
      a: 'Our standard turnaround time is 24 to 48 hours. Express 12-hour laundry cleaning is available upon special request, subject to slot availability.',
    },
    {
      q: 'Is there a minimum order limit?',
      a: 'No, we do not have a minimum order limit! Whether you have 1 shirt or 50 garments, we will schedule a pickup. The logistics charges adjust dynamically based on your load size.',
    },
  ];

  return (
    <section id="faq" className="py-20 bg-[#f8fafc] border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase font-extrabold tracking-widest text-diamond-600 mb-3">
            Frequently Asked Questions
          </h2>
          <h3 className="font-display text-3xl font-extrabold text-slate-900 mb-4">
            Answers to Your Questions
          </h3>
          <p className="text-slate-500">
            Have queries about our dry cleaning or pickup services in Vadodara? Find answers below.
          </p>
        </div>

        {/* Accordions List */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group bg-white border border-slate-100 rounded-2xl p-5 [&_summary::-webkit-details-marker]:hidden shadow-sm hover:shadow-md transition-all text-left"
            >
              <summary className="flex items-center justify-between cursor-pointer focus:outline-none list-none">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded-lg bg-diamond-50 text-diamond-500 flex items-center justify-center">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <h4 className="font-display font-bold text-slate-900 text-sm sm:text-base">
                    {faq.q}
                  </h4>
                </div>
                
                {/* Arrow icon toggler */}
                <span className="ml-1.5 flex-shrink-0 rounded-full bg-slate-50 p-1.5 text-slate-400 group-open:rotate-180 transition-transform duration-300 border border-slate-100">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4.5 w-4.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
              </summary>

              <div className="mt-4 border-t border-slate-50 pt-4">
                <p className="text-slate-500 text-sm leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </details>
          ))}
        </div>

      </div>
    </section>
  );
};
