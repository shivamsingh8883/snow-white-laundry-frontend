import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// In-memory data store for demonstration
interface Order {
  id: string;
  name: string;
  phone: string;
  address: string;
  distance: number;
  clothesCount: number;
  timeSlot: string;
  date: string;
  pricing: {
    baseCleaning: number;
    pickupService: number;
    pickupServiceGst: number;
    distanceCharge: number;
    total: number;
  };
  status: 'Order Placed' | 'Pickup Scheduled' | 'Cleaning' | 'Ready for Delivery' | 'Delivered';
  createdAt: string;
}

const orders: Order[] = [];

// Root endpoint
app.get('/', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    message: 'Welcome to Snow White Laundry Backend API!',
    endpoints: {
      health: '/api/health',
      orders: '/api/orders'
    }
  });
});

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'Snow White Laundry Backend is running!' });
});

// Get all orders
app.get('/api/orders', (req: Request, res: Response) => {
  res.json(orders);
});

// Place a new order
app.post('/api/orders', (req: Request, res: Response) => {
  const { name, phone, address, distance, clothesCount, timeSlot, date, pricing } = req.body;

  if (!name || !phone || !address || clothesCount === undefined || distance === undefined) {
    return res.status(400).json({ error: 'Missing required booking details.' });
  }

  const newOrder: Order = {
    id: `SWL-${Math.floor(100000 + Math.random() * 900000)}`,
    name,
    phone,
    address,
    distance: Number(distance),
    clothesCount: Number(clothesCount),
    timeSlot,
    date,
    pricing,
    status: 'Order Placed',
    createdAt: new Date().toISOString()
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
});

// Update order status (for administrative dashboard demo in the future)
app.patch('/api/orders/:id/status', (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;

  const order = orders.find(o => o.id === id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found.' });
  }

  if (status) {
    order.status = status;
  }

  res.json(order);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
