import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Configuration variables
const WHATSAPP_ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN || '';
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID || '';
const OWNER_PHONE_NUMBER = process.env.OWNER_PHONE_NUMBER || '919876543210'; // Default owner number (with country code)
const VERIFY_TOKEN = process.env.VERIFY_TOKEN || 'snow_white_verify_token';

// In-memory data store for demonstration
interface Order {
  id: string;
  name: string;
  phone: string;
  address: string;
  locality?: string;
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

// Conversation context mapping
interface ActiveContext {
  orderId: string;
  customerPhone: string;
  customerName: string;
}

const orders: Order[] = [];
let activeOrderContext: ActiveContext | null = null;

// WhatsApp Message Sender Utility
async function sendWhatsAppMessage(to: string, text: string): Promise<boolean> {
  const cleanTo = to.replace(/\D/g, ''); // Ensure digits only

  if (!WHATSAPP_ACCESS_TOKEN || !WHATSAPP_PHONE_NUMBER_ID) {
    console.log(`[WhatsApp API Mock] Sending message to +${cleanTo}: "${text}"`);
    return true;
  }

  const url = `https://graph.facebook.com/v20.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`;
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: cleanTo,
        type: 'text',
        text: {
          preview_url: false,
          body: text
        }
      })
    });

    const data = await response.json() as any;
    if (!response.ok) {
      console.error('[WhatsApp API Error] Failed to send message:', data);
      return false;
    }
    console.log(`[WhatsApp API Success] Message sent to +${cleanTo} (ID: ${data.messages?.[0]?.id})`);
    return true;
  } catch (err) {
    console.error('[WhatsApp API Exception] Error sending message:', err);
    return false;
  }
}

// Root endpoint
app.get('/', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    message: 'Welcome to Snow White Laundry Backend API!',
    endpoints: {
      health: '/api/health',
      orders: '/api/orders',
      webhook: '/api/webhook/whatsapp'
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
app.post('/api/orders', async (req: Request, res: Response) => {
  const { name, phone, address, locality, distance, clothesCount, timeSlot, date, pricing } = req.body;

  if (!name || !phone || !address || clothesCount === undefined || distance === undefined) {
    return res.status(400).json({ error: 'Missing required booking details.' });
  }

  const newOrder: Order = {
    id: `SWL-${Math.floor(100000 + Math.random() * 900000)}`,
    name,
    phone,
    address,
    locality,
    distance: Number(distance),
    clothesCount: Number(clothesCount),
    timeSlot,
    date,
    pricing,
    status: 'Order Placed',
    createdAt: new Date().toISOString()
  };

  orders.push(newOrder);

  // Set this order as the Owner's Active Conversation Context
  activeOrderContext = {
    orderId: newOrder.id,
    customerPhone: newOrder.phone,
    customerName: newOrder.name
  };

  // Format the notification message for the Owner
  const ownerMessage = `🔔 *NEW ORDER - Snow White Laundry*
🆔 Order ID: ${newOrder.id}
📱 Customer: ${newOrder.name}
📞 Phone: ${newOrder.phone}
📍 Locality: ${locality || 'Not specified'}
🏠 Address: ${newOrder.address}
👕 Clothes: ${newOrder.clothesCount} Items
🚗 Distance: ${newOrder.distance} km
⏰ Pickup Slot: ${newOrder.timeSlot}
💰 Grand Total: ₹${newOrder.pricing.total}

_Reply directly to this message to send a message to the customer._`;

  // Dispatch the message to the Owner
  await sendWhatsAppMessage(OWNER_PHONE_NUMBER, ownerMessage);

  res.status(201).json(newOrder);
});

// Update order status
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

// GET /api/webhook/whatsapp - Webhook token verification required by Meta
app.get('/api/webhook/whatsapp', (req: Request, res: Response) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('[Webhook Verification] Webhook verified successfully!');
    return res.status(200).send(challenge);
  } else {
    console.error('[Webhook Verification] Verification failed. Check Verify Token.');
    return res.sendStatus(403);
  }
});

// POST /api/webhook/whatsapp - Listen and process incoming messages
app.post('/api/webhook/whatsapp', async (req: Request, res: Response) => {
  const body = req.body;

  if (body.object !== 'whatsapp_business_account') {
    return res.sendStatus(404);
  }

  // Acknowledge receipt of webhook event immediately to Meta (must respond 200)
  res.status(200).send('EVENT_RECEIVED');

  try {
    const entry = body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const message = value?.messages?.[0];

    if (!message) return; // Exit if it is not a message (e.g. sent/read status update)

    const from = message.from; // Sender's phone number
    const text = message.text?.body;

    if (!text) return; // Exit if message doesn't contain text

    console.log(`[Incoming WhatsApp Event] From: ${from}, Message: "${text}"`);

    const cleanFrom = from.replace(/\D/g, '');
    const cleanOwnerPhone = OWNER_PHONE_NUMBER.replace(/\D/g, '');

    // Check if the sender is the Business Owner
    if (cleanFrom === cleanOwnerPhone) {
      // 1. Search for order prefix e.g., "#SWL-123456 Message text"
      const prefixRegex = /#(SWL-\d{6})\s*(.*)/i;
      const match = text.match(prefixRegex);

      let targetCustomerPhone = '';
      let targetCustomerName = '';
      let replyContent = text;

      if (match) {
        const orderId = match[1].toUpperCase();
        replyContent = match[2];

        const order = orders.find(o => o.id === orderId);
        if (order) {
          targetCustomerPhone = order.phone;
          targetCustomerName = order.name;
          // Set active context to this order
          activeOrderContext = {
            orderId: order.id,
            customerPhone: order.phone,
            customerName: order.name
          };
          console.log(`[Webhook Owner Route] Found Order ID ${orderId}. Routing to customer: ${order.name}`);
        } else {
          console.log(`[Webhook Owner Route] Order ID ${orderId} parsed but not found in database.`);
        }
      } else if (activeOrderContext) {
        // 2. Default context routing
        targetCustomerPhone = activeOrderContext.customerPhone;
        targetCustomerName = activeOrderContext.customerName;
        console.log(`[Webhook Owner Route] No prefix. Routing to active context order: ${activeOrderContext.orderId} (${targetCustomerName})`);
      } else {
        console.log('[Webhook Owner Route] No active order context and no order ID prefix. Message ignored.');
        return;
      }

      if (targetCustomerPhone && replyContent.trim()) {
        const clientFormattedMsg = `*Snow White Laundry:* ${replyContent.trim()}`;
        await sendWhatsAppMessage(targetCustomerPhone, clientFormattedMsg);
      }
    } else {
      // The sender is a Customer
      // Attempt to identify the customer's order by their phone number
      const customerOrder = orders.find(o => o.phone.replace(/\D/g, '') === cleanFrom);
      const customerName = value?.contacts?.[0]?.profile?.name || 'Customer';
      const orderTag = customerOrder ? `(${customerOrder.id})` : '(No active order)';

      // Auto-switch owner context to this customer
      if (customerOrder) {
        activeOrderContext = {
          orderId: customerOrder.id,
          customerPhone: customerOrder.phone,
          customerName: customerName
        };
      }

      // Format forwarding message to the Owner
      const forwardToOwner = `✉️ *Message from ${customerName} ${orderTag}:*
"${text}"

_Reply directly to respond to this customer._`;

      await sendWhatsAppMessage(OWNER_PHONE_NUMBER, forwardToOwner);
    }
  } catch (err) {
    console.error('[Webhook Processing Error]', err);
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
