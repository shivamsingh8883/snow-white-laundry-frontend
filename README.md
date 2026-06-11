<<<<<<< HEAD
# Snow White Laundry (Frontend)

This is the premium, highly interactive frontend application for **Snow White Laundry** (Vadodara). Built with React, TypeScript, Tailwind CSS, and Vite, it is designed for direct deployment on Vercel.

## 🛠 Tech Stack
- **Framework**: React (v19) + Vite
- **Styling**: Tailwind CSS (v3)
- **Icons**: Lucide React
- **Language**: TypeScript

## 🚀 Setup and Installation

1. Navigate to the project directory:
   ```sh
   cd snow-white-laundry-frontend
   ```

2. Install dependencies:
   ```sh
   npm install
   ```

3. Start the Vite development server:
   ```sh
   npm run dev
   ```

4. Build for production (Vercel deployment):
   ```sh
   npm run build
   ```

## 🌐 Environment Variables
If your frontend needs to connect to the deployed backend on Railway, make sure to update the API base URL in your source code or configure environment variables accordingly.
=======
# Snow White Laundry (Vadodara) - Premium Demo Website

This is a premium, highly interactive prototype website built for **Snow White Laundry**, a professional laundry and dry-cleaning service based in Vadodara, Gujarat. 

It is designed with a **"Clean White" / "Diamond White"** theme (highlighting pristine whites, icy blue gradients, and diamond sparkles) to project high hygiene, precision care, and premium quality.

---

## 🛠 Tech Stack

- **Frontend**: React (v18+) + TypeScript + Vite + Tailwind CSS (v3) + Lucide Icons
- **Backend**: Skeletal Node.js Express server configured with TypeScript (ready for future database and API integration).

---

## 📐 Project Structure

```
snow-white-laundry/
├── README.md
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── server/                    <-- Backend Express Folder
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       └── index.ts
└── src/                       <-- Frontend React Folder
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── types.ts
    └── components/
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── Services.tsx
        ├── BookingModal.tsx   <-- Step-by-step logic
        ├── Dashboard.tsx      <-- Simulated state tracker
        ├── HowItWorks.tsx
        ├── Testimonials.tsx
        ├── FAQ.tsx
        └── Footer.tsx
```

---

## 📦 How to Run

### 1. Run the Frontend (Vite)
Navigate to the root directory and start the dev server:
```sh
# Install dependencies
npm install

# Run Vite dev server
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your web browser.

### 2. Run the Backend (Express Skeleton)
Navigate to the `server/` directory and start the API dev server:
```sh
cd server

# Install dependencies
npm install

# Start development server (via ts-node-dev)
npm run dev
```
The API server will listen on [http://localhost:3000](http://localhost:3000) with health-checks at `/api/health`.

---

## 🧮 Demo Pickup & Drop Pricing Formula

This prototype implements the exact business calculations requested to pitch the laundry owner:

1. **Base Cleaning Charge**: Flat **₹100** for the laundry cleaning load.
2. **Clothes Count Service Charge**:
   - **Less than 10 clothes**: ₹50 + 18% GST (₹59.00 total)
   - **10 or more clothes**: ₹80 + 18% GST (₹94.40 total)
3. **Distance Logistics Charge**:
   - **Under 6 km**: Flat **₹50**
   - **6 km or more**: Flat **₹100**
4. **Grand Total** = Base Cleaning Fee + Clothes Charge + GST (18% of Clothes Charge) + Distance Charge.

---

## 📈 Order Tracker Simulation

Upon confirming an order in the booking wizard, the request is stored in `LocalStorage` and visible on the active order tracking dashboard. 
To showcase a full real-world workflow to the owner:
- Active order states simulate progression: `Order Placed` ➔ `Pickup Scheduled` ➔ `Cleaning` ➔ `Ready for Delivery` ➔ `Delivered`.
- States advance automatically every **25 seconds** on the dashboard.
>>>>>>> da04f255df984396450b993642217d34799589a4
