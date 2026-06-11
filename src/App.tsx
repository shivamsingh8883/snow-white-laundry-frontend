import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { HowItWorks } from './components/HowItWorks';
import { Dashboard } from './components/Dashboard';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import type { Order } from './types';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);

  // Load orders from LocalStorage on mount
  useEffect(() => {
    const savedOrders = localStorage.getItem('snow_white_orders');
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (err) {
        console.error('Failed to parse orders from localStorage:', err);
      }
    }
  }, []);

  // Update orders and sync with LocalStorage
  const handleUpdateOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    localStorage.setItem('snow_white_orders', JSON.stringify(newOrders));
  };

  const handleAddOrder = (order: Order) => {
    const newOrders = [order, ...orders];
    handleUpdateOrders(newOrders);
  };

  const handleOpenBooking = () => setIsBookingOpen(true);
  const handleCloseBooking = () => setIsBookingOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      <Navbar onOpenBooking={handleOpenBooking} />
      
      <main className="flex-grow">
        <Hero onOpenBooking={handleOpenBooking} />
        <Services onOpenBooking={handleOpenBooking} />
        <HowItWorks />
        <Dashboard orders={orders} onUpdateOrders={handleUpdateOrders} />
        <Testimonials />
        <FAQ />
      </main>

      <Footer />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        onAddOrder={handleAddOrder}
      />
    </div>
  );
}

export default App;
