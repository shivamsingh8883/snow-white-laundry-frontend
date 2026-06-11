import React, { useState, useEffect } from 'react';
import { ClipboardList, Truck, Droplets, Package, CheckCircle2, ChevronRight, Clock, MapPin, Calculator, RefreshCw } from 'lucide-react';
import type { Order, OrderStatus } from '../types';

interface DashboardProps {
  orders: Order[];
  onUpdateOrders: (orders: Order[]) => void;
}

const STATUS_STAGES: OrderStatus[] = [
  'Order Placed',
  'Pickup Scheduled',
  'Cleaning',
  'Ready for Delivery',
  'Delivered'
];

const STAGE_ICONS = {
  'Order Placed': <ClipboardList className="w-5 h-5" />,
  'Pickup Scheduled': <Truck className="w-5 h-5" />,
  'Cleaning': <Droplets className="w-5 h-5 animate-bounce" />,
  'Ready for Delivery': <Package className="w-5 h-5" />,
  'Delivered': <CheckCircle2 className="w-5 h-5" />
};

const STAGE_DESCRIPTIONS = {
  'Order Placed': 'We have received your request and are coordinating a pickup agent.',
  'Pickup Scheduled': 'A delivery executive has been assigned and is heading to your location in Vadodara.',
  'Cleaning': 'Your garments are undergoing our diamond-care washing and dry cleaning treatment.',
  'Ready for Delivery': 'Immaculately cleaned and packed. Out for delivery to your doorstep.',
  'Delivered': 'Your clothes have been safely delivered. Thank you for choosing Snow White!'
};

export const Dashboard: React.FC<DashboardProps> = ({ orders, onUpdateOrders }) => {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  // Background simulator: advances active order statuses every 30 seconds
  useEffect(() => {
    if (orders.length === 0) return;

    const interval = setInterval(() => {
      let updated = false;
      const newOrders = orders.map((order) => {
        if (order.status === 'Delivered') return order;

        const currentIndex = STATUS_STAGES.indexOf(order.status);
        if (currentIndex < STATUS_STAGES.length - 1) {
          updated = true;
          return {
            ...order,
            status: STATUS_STAGES[currentIndex + 1]
          };
        }
        return order;
      });

      if (updated) {
        onUpdateOrders(newOrders);
      }
    }, 25000); // 25 seconds for snappy demo transitions

    return () => clearInterval(interval);
  }, [orders, onUpdateOrders]);

  // Set default selected order if none selected
  useEffect(() => {
    if (orders.length > 0 && !selectedOrderId) {
      setSelectedOrderId(orders[0].id);
    }
  }, [orders, selectedOrderId]);

  const selectedOrder = orders.find((o) => o.id === selectedOrderId);

  // Helper to get active step index
  const getActiveStepIndex = (status: OrderStatus): number => {
    return STATUS_STAGES.indexOf(status);
  };

  return (
    <section id="dashboard" className="py-20 bg-[#f8fafc] border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
            <span>Live order tracker</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Track Your Pickup & Clean Status
          </h2>
          <p className="text-slate-500">
            Submit a booking above and watch the status progress in real-time. We simulate the full lifecycle of your laundry.
          </p>
        </div>

        {orders.length === 0 ? (
          /* Empty Dashboard State */
          <div className="bg-white rounded-3xl p-12 border border-slate-100 shadow-sm max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center mx-auto mb-6">
              <ClipboardList className="w-8 h-8" />
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900 mb-2">No Active Bookings</h3>
            <p className="text-slate-500 text-sm max-w-md mx-auto mb-6 leading-relaxed">
              Place a demo order using the "Book Free Pickup" button at the top to populate your dashboard and see the status tracker in action.
            </p>
          </div>
        ) : (
          /* Active Dashboard Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Order List */}
            <div className="lg:col-span-4 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col gap-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-50">
                <span className="font-bold text-slate-900 text-sm">Your Bookings</span>
                <span className="bg-diamond-50 text-diamond-700 text-xs font-bold px-2 py-0.5 rounded-md">
                  {orders.length}
                </span>
              </div>

              <div className="flex flex-col gap-2.5 max-h-[420px] overflow-y-auto pr-1">
                {orders.map((order) => {
                  const isSelected = order.id === selectedOrderId;
                  return (
                    <button
                      key={order.id}
                      onClick={() => setSelectedOrderId(order.id)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                        isSelected 
                          ? 'border-diamond-300 bg-diamond-50/20 shadow-sm shadow-diamond-500/5' 
                          : 'border-slate-50 hover:bg-slate-50 bg-white'
                      }`}
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <span className="font-display font-extrabold text-sm text-slate-900">{order.id}</span>
                          <span className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                            order.status === 'Delivered' 
                              ? 'bg-emerald-50 text-emerald-700' 
                              : 'bg-blue-50 text-blue-700 animate-pulse'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-medium">
                          {order.locality} • {order.clothesCount} Items
                        </span>
                      </div>
                      <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${isSelected ? 'translate-x-0.5' : ''}`} />
                    </button>
                  );
                })}
              </div>

              <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 flex items-start gap-3 mt-2">
                <RefreshCw className="w-4 h-4 text-emerald-600 animate-spin mt-0.5" />
                <p className="text-[11px] text-emerald-700 leading-normal font-medium">
                  <strong>Simulating order states:</strong> Orders progress to the next stage automatically every 25 seconds for preview.
                </p>
              </div>
            </div>

            {/* Right Column: Tracking Visuals */}
            {selectedOrder && (
              <div className="lg:col-span-8 flex flex-col gap-6 animate-fadeIn">
                
                {/* Stepper Card */}
                <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-50 mb-8">
                    <div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tracking Order</span>
                      <h3 className="font-display text-2xl font-extrabold text-slate-900 mt-1">
                        {selectedOrder.id}
                      </h3>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <Clock className="w-4 h-4" />
                        <span>Pickup: {selectedOrder.timeSlot}</span>
                      </div>
                    </div>
                  </div>

                  {/* Horizontal Stepper (Desktop) / Vertical Stepper (Mobile) */}
                  <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-4 mb-8">
                    
                    {/* Connecting line (Desktop) */}
                    <div className="hidden md:block absolute left-[5%] right-[5%] top-6 h-0.5 bg-slate-100 -z-10">
                      <div 
                        className="h-full bg-diamond-500 transition-all duration-500"
                        style={{ width: `${(getActiveStepIndex(selectedOrder.status) / (STATUS_STAGES.length - 1)) * 100}%` }}
                      />
                    </div>

                    {STATUS_STAGES.map((stage, index) => {
                      const isActive = index <= getActiveStepIndex(selectedOrder.status);
                      const isCurrent = stage === selectedOrder.status;
                      
                      return (
                        <div key={stage} className="flex md:flex-col items-center gap-4 md:gap-2 text-left md:text-center w-full relative z-10">
                          {/* Step Icon circle */}
                          <div 
                            className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all ${
                              isCurrent 
                                ? 'bg-diamond-500 text-white border-diamond-500 shadow-md shadow-diamond-500/20 scale-110' 
                                : isActive 
                                  ? 'bg-diamond-50 text-diamond-600 border-diamond-200' 
                                  : 'bg-white text-slate-300 border-slate-100'
                            }`}
                          >
                            {STAGE_ICONS[stage]}
                          </div>
                          
                          <div>
                            <span className={`block font-display text-sm font-bold ${
                              isCurrent ? 'text-diamond-600 font-extrabold' : isActive ? 'text-slate-800' : 'text-slate-400'
                            }`}>
                              {stage}
                            </span>
                            <span className="block md:hidden text-xs text-slate-400 mt-0.5">
                              {index + 1} of 5
                            </span>
                          </div>
                        </div>
                      );
                    })}

                  </div>

                  {/* Status Banner Card */}
                  <div className="bg-[#f8fafc] border border-slate-100 rounded-2xl p-5 text-left flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-white border border-slate-100 text-diamond-600 flex items-center justify-center">
                      {STAGE_ICONS[selectedOrder.status]}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">Status Update</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {STAGE_DESCRIPTIONS[selectedOrder.status]}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Details Breakdown Card */}
                <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                  
                  {/* Delivery Location & Timing */}
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-base mb-4 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-diamond-500" />
                      Delivery & Address
                    </h4>
                    <div className="flex flex-col gap-3.5 text-sm">
                      <div>
                        <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Client Name</span>
                        <span className="text-slate-800 font-semibold">{selectedOrder.name}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Contact</span>
                        <span className="text-slate-800 font-semibold">{selectedOrder.phone}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Local Area</span>
                        <span className="text-slate-800 font-semibold">{selectedOrder.locality}, Vadodara</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Pickup Address</span>
                        <span className="text-slate-500 mt-0.5 block leading-relaxed">{selectedOrder.address}</span>
                      </div>
                    </div>
                  </div>

                  {/* Pricing Overview */}
                  <div className="border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-8">
                    <h4 className="font-display font-bold text-slate-900 text-base mb-4 flex items-center gap-2">
                      <Calculator className="w-4 h-4 text-diamond-500" />
                      Invoice Summary
                    </h4>
                    <div className="flex flex-col gap-2.5 text-sm">
                      <div className="flex justify-between text-slate-500">
                        <span>Base Cleaning Charge</span>
                        <span className="font-semibold text-slate-850">₹{selectedOrder.pricing.baseCleaning}</span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>Load Service Charge ({selectedOrder.clothesCount} clothes)</span>
                        <span className="font-semibold text-slate-850">₹{selectedOrder.pricing.clothesCountCharge}</span>
                      </div>
                      <div className="flex justify-between text-slate-500">
                        <span>GST (18% on service charge)</span>
                        <span className="font-semibold text-slate-850">₹{selectedOrder.pricing.pickupServiceGst}</span>
                      </div>
                      <div className="flex justify-between text-slate-500 pb-2.5 border-b border-slate-100">
                        <span>Distance Logistics ({selectedOrder.distance} km)</span>
                        <span className="font-semibold text-slate-850">₹{selectedOrder.pricing.distanceCharge}</span>
                      </div>
                      <div className="flex justify-between text-slate-900 font-extrabold text-base pt-1">
                        <span>Total Paid</span>
                        <span className="text-diamond-600">₹{selectedOrder.pricing.total}</span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
};
