export interface PricingBreakdown {
  baseCleaning: number;       // ₹100 per cloth rate
  clothesCountCharge: number; // ₹50 or ₹80 based on count
  pickupServiceGst: number;   // 18% of clothesCountCharge
  distanceCharge: number;     // ₹50 or ₹100 based on distance
  total: number;
}

export type OrderStatus = 'Order Placed' | 'Pickup Scheduled' | 'Cleaning' | 'Ready for Delivery' | 'Delivered';

export interface Order {
  id: string;
  name: string;
  phone: string;
  address: string;
  locality: string;
  distance: number;
  clothesCount: number;
  timeSlot: string;
  date: string;
  pricing: PricingBreakdown;
  status: OrderStatus;
  createdAt: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: 'laundry' | 'dry-cleaning' | 'ironing' | 'steam-press';
  price: number;
  unit: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  locality: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
