import React, { useState, useEffect, useRef } from 'react';
import { X, ArrowRight, ArrowLeft, Sparkles, MapPin, Calculator, Calendar, CheckCircle2 } from 'lucide-react';
import type { Order, PricingBreakdown } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddOrder: (order: Order) => void;
}

const LOCALITIES = [
  'Alkapuri',
  'Gotri',
  'Akota',
  'Karelibaug',
  'Manjalpur',
  'Fatehgunj',
  'Sama',
  'Vasna',
  'Waghodia Road',
  'Subhanpura'
];

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, onAddOrder }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  
  // Form states
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [clothesCount, setClothesCount] = useState<number>(8);
  const [distance, setDistance] = useState<number>(4);
  const [locality, setLocality] = useState<string>(LOCALITIES[0]);
  const [address, setAddress] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [timeSlot, setTimeSlot] = useState<string>('09:00 AM - 12:00 PM');
  const [date, setDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0] // Default to tomorrow
  );

  // Success screen state
  const [isSuccess, setIsSuccess] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');

  // Handle open/close of native <dialog> and lock background scroll
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      // Reset state on open
      setStep(1);
      setIsSuccess(false);
      dialog.showModal();
      document.body.style.overflow = 'hidden'; // Disable background scrolling
    } else {
      dialog.close();
      document.body.style.overflow = ''; // Re-enable background scrolling
    }

    return () => {
      document.body.style.overflow = ''; // Cleanup on unmount
    };
  }, [isOpen]);

  // Click outside to close (light-dismiss fallback for unsupported browsers)
  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Standard check to see if target is the backdrop itself
    if (e.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      const isInside = (
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width
      );
      if (!isInside) {
        onClose();
      }
    }
  };

  // Pricing calculations
  const calculatePricing = (): PricingBreakdown => {
    const baseCleaning = 100 * clothesCount; // ₹100 per cloth rate
    
    // Clothes Count service charge: <10 is ₹50, >=10 is ₹80
    const clothesCountCharge = clothesCount < 10 ? 50 : 80;
    const pickupServiceGst = Number((clothesCountCharge * 0.18).toFixed(2));
    
    // Distance charge: <6km is ₹50, >=6km is ₹100
    const distanceCharge = distance < 6 ? 50 : 100;
    
    const total = baseCleaning + clothesCountCharge + pickupServiceGst + distanceCharge;

    return {
      baseCleaning,
      clothesCountCharge,
      pickupServiceGst,
      distanceCharge,
      total: Number(total.toFixed(2))
    };
  };

  const pricing = calculatePricing();

  // Step transitions
  const handleNextStep = () => {
    if (step < 3) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as 1 | 2 | 3);
    }
  };

  // Submit order
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim() || !address.trim()) {
      alert('Please fill out all contact and address fields.');
      return;
    }

    const orderPayload = {
      name,
      phone,
      address,
      locality,
      distance,
      clothesCount,
      timeSlot,
      date,
      pricing
    };

    let newOrder: Order;

    try {
      const response = await fetch('http://localhost:3000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderPayload)
      });

      if (!response.ok) {
        throw new Error('API server returned error');
      }

      newOrder = await response.json() as Order;
      console.log('[BookingModal] Order created on backend & WhatsApp dispatched:', newOrder);
    } catch (err) {
      console.warn('[BookingModal] Backend offline. Falling back to local storage creation.', err);
      // Fallback local storage creation
      const newOrderId = `SWL-${Math.floor(100000 + Math.random() * 900000)}`;
      newOrder = {
        id: newOrderId,
        name,
        phone,
        address,
        locality,
        distance,
        clothesCount,
        timeSlot,
        date,
        pricing,
        status: 'Order Placed',
        createdAt: new Date().toISOString()
      };
    }

    onAddOrder(newOrder);
    setPlacedOrderId(newOrder.id);
    setIsSuccess(true);
  };

  const handleDone = () => {
    onClose();
    // Reset inputs
    setName('');
    setPhone('');
    setAddress('');
    setStep(1);
    setIsSuccess(false);
  };

  return (
    <dialog
      ref={dialogRef}
      onClick={handleDialogClick}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="bg-white rounded-3xl p-0 shadow-2xl max-w-lg w-full overflow-hidden border border-slate-100 max-h-[90vh] h-fit"
    >
      {/* Modal Wrapper */}
      <div className="relative bg-white flex flex-col max-h-[90vh] w-full">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-diamond-50 text-diamond-600">
              <Sparkles className="w-5 h-5 animate-sparkle" />
            </div>
            <span className="font-display font-bold text-slate-900 text-lg">
              {isSuccess ? 'Pickup Scheduled!' : 'Book Pickup & Delivery'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Screen */}
        {isSuccess ? (
          <div className="p-8 text-center flex flex-col items-center justify-center my-auto animate-fadeIn">
            <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100 flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="font-display text-2xl font-extrabold text-slate-900 mb-2">
              Congratulations!
            </h3>
            <p className="text-slate-500 text-sm max-w-sm mb-6 leading-relaxed">
              Your pickup is scheduled. We have created a simulated order <span className="font-bold text-slate-800">{placedOrderId}</span>. You can track its live cleaning progress on the dashboard below.
            </p>
            
            {/* Price breakdown summary */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 w-full text-left mb-8">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Order Details</h4>
              <div className="flex justify-between text-sm py-1.5 border-b border-slate-100/50">
                <span className="text-slate-500">Service Area</span>
                <span className="font-semibold text-slate-800">{locality}, Vadodara</span>
              </div>
              <div className="flex justify-between text-sm py-1.5 border-b border-slate-100/50">
                <span className="text-slate-500">Clothes Load</span>
                <span className="font-semibold text-slate-800">{clothesCount} Items</span>
              </div>
              <div className="flex justify-between text-sm py-2 pt-3 font-bold text-slate-900">
                <span>Paid (Base + Delivery)</span>
                <span className="text-diamond-600">₹{pricing.total}</span>
              </div>
            </div>

            <button
              onClick={handleDone}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-2xl transition-all"
            >
              Go to Dashboard
            </button>
          </div>
        ) : (
          /* Checkout Steps */
          <div className="flex-1 overflow-y-auto">
            {/* Progress Stepper Bar */}
            <div className="px-6 pt-5 pb-3">
              <div className="flex justify-between items-center mb-1">
                <span className={`text-[10px] font-bold uppercase tracking-wider ${step >= 1 ? 'text-diamond-600' : 'text-slate-400'}`}>1. Clothes</span>
                <span className={`text-[10px] font-bold uppercase tracking-wider ${step >= 2 ? 'text-diamond-600' : 'text-slate-400'}`}>2. Distance</span>
                <span className={`text-[10px] font-bold uppercase tracking-wider ${step >= 3 ? 'text-diamond-600' : 'text-slate-400'}`}>3. Overview</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-diamond-500 transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 pt-4 flex flex-col gap-6">
              
              {/* STEP 1: Clothes Count */}
              {step === 1 && (
                <div className="flex flex-col gap-5 animate-slideLeft">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
                      <Calculator className="w-5 h-5 text-diamond-500" />
                      How many clothes do you have?
                    </h3>
                    <p className="text-xs text-slate-500">
                      Pricing adjusts dynamically. Lesser loads cost less service charge.
                    </p>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex items-center justify-center gap-6 py-6 bg-diamond-50/50 rounded-2xl border border-diamond-100/50">
                    <button
                      type="button"
                      onClick={() => setClothesCount(Math.max(1, clothesCount - 1))}
                      className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-xl font-bold flex items-center justify-center hover:bg-slate-50 shadow-sm active:scale-95 transition-all text-slate-700"
                    >
                      -
                    </button>
                    <div className="text-center min-w-[80px]">
                      <span className="text-4xl font-extrabold text-slate-900 font-display">
                        {clothesCount}
                      </span>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-0.5">Clothes</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setClothesCount(clothesCount + 1)}
                      className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-xl font-bold flex items-center justify-center hover:bg-slate-50 shadow-sm active:scale-95 transition-all text-slate-700"
                    >
                      +
                    </button>
                  </div>

                  {/* Formula Helper Card */}
                  <div className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col gap-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Demo Rules Calculation</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className={`p-3 rounded-xl border text-left transition-all ${
                        clothesCount < 10 
                          ? 'border-diamond-400 bg-diamond-50/30' 
                          : 'border-slate-100 opacity-60'
                      }`}>
                        <span className="block text-xs font-bold text-slate-800">Under 10 Clothes</span>
                        <span className="block text-lg font-extrabold text-diamond-600 mt-1">₹50 + GST</span>
                        <p className="text-[10px] text-slate-400 mt-0.5">Best for minor daily loads</p>
                      </div>

                      <div className={`p-3 rounded-xl border text-left transition-all ${
                        clothesCount >= 10 
                          ? 'border-diamond-400 bg-diamond-50/30' 
                          : 'border-slate-100 opacity-60'
                      }`}>
                        <span className="block text-xs font-bold text-slate-800">10+ Clothes</span>
                        <span className="block text-lg font-extrabold text-diamond-600 mt-1">₹80 + GST</span>
                        <p className="text-[10px] text-slate-400 mt-0.5">Commercial laundry rates</p>
                      </div>
                    </div>
                    
                    {/* Live Preview */}
                    <div className="flex justify-between items-center bg-slate-50 px-4 py-2.5 rounded-xl text-sm mt-2">
                      <span className="text-slate-500 font-medium">Estimated Service Charge:</span>
                      <span className="font-bold text-slate-800">
                        ₹{pricing.clothesCountCharge} + GST (₹{pricing.pickupServiceGst}) = ₹{(pricing.clothesCountCharge + pricing.pickupServiceGst).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Distance & Locality */}
              {step === 2 && (
                <div className="flex flex-col gap-5 animate-slideLeft">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-diamond-500" />
                      Where should we pickup & drop?
                    </h3>
                    <p className="text-xs text-slate-500">
                      Distance determines pickup & drop logistics charges.
                    </p>
                  </div>

                  {/* Locality Selector */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Select Locality in Vadodara</label>
                    <select
                      value={locality}
                      onChange={(e) => setLocality(e.target.value)}
                      className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-diamond-500 focus:bg-white text-slate-800"
                    >
                      {LOCALITIES.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Distance Slider */}
                  <div className="flex flex-col gap-3 bg-diamond-50/50 border border-diamond-100/50 p-5 rounded-2xl">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Simulated Distance</label>
                      <span className="font-display font-extrabold text-diamond-600 text-lg">
                        {distance} km
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="15"
                      value={distance}
                      onChange={(e) => setDistance(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-diamond-600 focus:outline-none"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 font-bold px-1">
                      <span>1 km</span>
                      <span>6 km (Charge Limit)</span>
                      <span>15 km</span>
                    </div>
                  </div>

                  {/* Distance rules helper */}
                  <div className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col gap-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Distance Charge Rules</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className={`p-3 rounded-xl border text-left transition-all ${
                        distance < 6 
                          ? 'border-diamond-400 bg-diamond-50/30' 
                          : 'border-slate-100 opacity-60'
                      }`}>
                        <span className="block text-xs font-bold text-slate-800">Under 6 km</span>
                        <span className="block text-lg font-extrabold text-diamond-600 mt-1">₹50</span>
                        <p className="text-[10px] text-slate-400 mt-0.5">Short distance discount</p>
                      </div>

                      <div className={`p-3 rounded-xl border text-left transition-all ${
                        distance >= 6 
                          ? 'border-diamond-400 bg-diamond-50/30' 
                          : 'border-slate-100 opacity-60'
                      }`}>
                        <span className="block text-xs font-bold text-slate-800">6 km or more</span>
                        <span className="block text-lg font-extrabold text-diamond-600 mt-1">₹100</span>
                        <p className="text-[10px] text-slate-400 mt-0.5">Long distance surcharge</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center bg-slate-50 px-4 py-2.5 rounded-xl text-sm mt-2">
                      <span className="text-slate-500 font-medium">Estimated Delivery Charge:</span>
                      <span className="font-bold text-slate-800">₹{pricing.distanceCharge}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Final Overview & Contact Details */}
              {step === 3 && (
                <div className="flex flex-col gap-5 animate-slideLeft">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-diamond-500" />
                      Review Order & Contact Details
                    </h3>
                    <p className="text-xs text-slate-500">
                      Confirm pricing details and fill contact information to book.
                    </p>
                  </div>

                  {/* Price Overview Card */}
                  <div className="bg-diamond-50 border border-diamond-100 p-5 rounded-2xl text-left">
                    <h4 className="text-xs font-bold text-diamond-700 uppercase tracking-wider mb-3">Order Cost Breakdown</h4>
                    <div className="flex flex-col gap-2.5 text-sm">
                      <div className="flex justify-between text-slate-600">
                        <span>Base Cleaning Fee (₹100/cloth)</span>
                        <span className="font-semibold text-slate-850">₹{pricing.baseCleaning}</span>
                      </div>
                      
                      <div className="flex justify-between text-slate-600">
                        <span>Clothes Load Service Charge ({clothesCount} items)</span>
                        <span className="font-semibold text-slate-850">₹{pricing.clothesCountCharge}</span>
                      </div>

                      <div className="flex justify-between text-slate-600">
                        <span>GST (18% on service charge)</span>
                        <span className="font-semibold text-slate-850">₹{pricing.pickupServiceGst}</span>
                      </div>

                      <div className="flex justify-between text-slate-600 pb-2.5 border-b border-diamond-100">
                        <span>Distance Pickup/Drop ({distance} km)</span>
                        <span className="font-semibold text-slate-850">₹{pricing.distanceCharge}</span>
                      </div>

                      <div className="flex justify-between text-slate-900 font-extrabold text-base pt-1">
                        <span>Grand Total</span>
                        <span className="text-diamond-600">₹{pricing.total}</span>
                      </div>
                    </div>
                  </div>

                  {/* Personal details inputs */}
                  <div className="flex flex-col gap-3.5">
                    <div className="grid grid-cols-2 gap-3.5">
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Your Name</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Rahul Sharma"
                          className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-diamond-500 focus:bg-white text-slate-800"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. +91 98765 43210"
                          className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-diamond-500 focus:bg-white text-slate-800"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Detailed Address ({locality})</label>
                      <textarea
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="House No., Building Name, Street Name..."
                        rows={2}
                        className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-diamond-500 focus:bg-white text-slate-800 resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3.5">
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          Pickup Date
                        </label>
                        <input
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-diamond-500 focus:bg-white text-slate-800"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Time Slot</label>
                        <select
                          value={timeSlot}
                          onChange={(e) => setTimeSlot(e.target.value)}
                          className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-diamond-500 focus:bg-white text-slate-805 text-slate-800"
                        >
                          <option>09:00 AM - 12:00 PM</option>
                          <option>12:00 PM - 03:00 PM</option>
                          <option>03:00 PM - 06:00 PM</option>
                          <option>06:00 PM - 09:00 PM</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Footer buttons */}
              <div className="flex items-center gap-3 border-t border-slate-100 pt-5 mt-4">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                )}
                
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="flex-1 bg-diamond-600 text-white hover:bg-diamond-700 px-5 py-3 rounded-xl font-bold text-sm transition-all shadow-md shadow-diamond-100 flex items-center justify-center gap-2"
                  >
                    Next
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="flex-1 bg-slate-900 text-white hover:bg-slate-800 px-5 py-3 rounded-xl font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    Confirm Pickup & Order
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </dialog>
  );
};
