# Sovereign Checkout Demo – Frontend

A lightweight React + Vite storefront demonstrating multi-rail checkout behavior for high-risk and unstable payment environments.

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Axios for API calls
- React Router for navigation

## How to Run

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## How to Change API Base URL

The API base URL is configured in `/src/config.ts`:

```typescript
export const API_BASE = "http://localhost:3000";
```

Simply edit this file and change the URL to point to your backend server.

## Demo Instructions

### 1. Product List Page (`/`)
- Displays all available products from the backend
- Each product card shows:
  - Product image (if available)
  - Product name
  - Price
  - "Checkout" button

### 2. Checkout Page (`/checkout/:productId`)
- Automatically creates an order when the page loads
- Displays:
  - Order ID
  - Product summary
  - Two payment options:
    - **Pay with Card** - Always fails (as per demo requirements)
    - **Pay with Crypto** - Succeeds and navigates to order status page

### 3. Order Status Page (`/order/:id`)
- Shows the current status of an order:
  - Order ID
  - Status (pending, paid, failed)
  - Payment method used (if paid)
  - Product details

## API Endpoints Used

The frontend expects the following backend endpoints:

- `GET /products` - Fetch all products
- `POST /checkout/create` - Create a new order (body: `{ productId: string }`)
- `POST /checkout/pay/card` - Attempt card payment (body: `{ orderId: string }`) - Always fails
- `POST /checkout/pay/crypto` - Process crypto payment (body: `{ orderId: string }`) - Succeeds
- `GET /order/:id` - Get order details by ID

## Features

- ✅ Clean, minimal UI with Tailwind CSS
- ✅ Loading states for all API calls
- ✅ Error handling with user-friendly messages
- ✅ Status colors (red for failed, green for confirmed)
- ✅ Responsive design
- ✅ Type-safe with TypeScript

## Project Structure

```
src/
  ├── api/
  │   ├── http.ts          # Axios instance configuration
  │   ├── products.ts       # Products API calls
  │   └── checkout.ts       # Checkout API calls
  ├── components/
  │   ├── Button.tsx        # Reusable button component
  │   ├── ProductCard.tsx   # Product card component
  │   └── StatusMessage.tsx # Status/error message component
  ├── pages/
  │   ├── ProductsPage.tsx  # Product list page
  │   ├── CheckoutPage.tsx  # Checkout page
  │   └── OrderStatusPage.tsx # Order status page
  ├── config.ts             # API base URL configuration
  ├── router.tsx            # React Router setup
  ├── App.tsx               # Main app component
  ├── main.tsx              # Entry point
  └── index.css             # Global styles with Tailwind
```

## Notes

- This is a **demo application** only - no real authentication or payment processing
- All payment flows are simulated
- Card payments always fail to demonstrate the fallback to crypto payment
- Crypto payments always succeed to demonstrate the complete flow

