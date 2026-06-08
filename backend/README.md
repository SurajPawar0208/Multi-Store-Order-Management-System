# Multi-Store Order System (Backend)

Node.js + Express + MongoDB backend for managing orders, real-time notifications (Socket.IO), archival, and analytics.

# Prerequisites

- Node.js (v18+ recommended)
- MongoDB connection string

# Setup

1. Install dependencies
   - `cd backend`
   - `npm install`

2. Create environment file
   - Create `backend/.env` with:
     - `MONGO_URI=your_mongodb_connection_string`
     - `PORT=5000`

3. Run backend
   - `npm run dev`

Server runs on:
- `http://localhost:5000`

# API Documentation

# A) Orders

# POST `/orders`

Create a new order.

**Body**

```json
{
  "storeId": 123,
  "totalAmount": 999,
  "items": [
    { "itemId": 1, "qty": 2 }
  ]
}
```

**Response**
```json
{
  "success": true,
  "data": { }
}
```

---

# GET `/orders?page=1&limit=10&storeId=...`

Fetch orders with pagination.

**Query params**

- `page` (default: 1)
- `limit` (default: 10)
- `storeId` or `store_id` (both are accepted)

**Response**

```json
{
  "success": true,
  "page": 1,
  "limit": 10,
  "total": 25,
  "data": [ ]
}
```

---

#### PATCH `/orders/:id/status`

Update an order status.

**Body**

```json
{
  "status": "PLACED" | "PREPARING" | "COMPLETED"
}
```

**Response**

```json
{
  "success": true,
  "data": { }
}
```

# B) Archive

# POST `/archive-orders`

Move orders older than 30 days to archive storage.

**Response**

```json
{
  "success": true,
  "archived": 10
}
```

# C) Analytics

# GET `/analytics/orders-per-day`

**Response**

```json
{
  "success": true,
  "data": [ ]
}
```

# GET `/analytics/revenue-per-store`

**Response**

```json
{
  "success": true,
  "data": [ ]
}
```

# GET `/analytics/top-items`

**Response**

```json
{
  "success": true,
  "data": [ ]
}
```

# D) WebSockets (Socket.IO)

**Socket server:** `http://localhost:5000`

**Events emitted:**

- `new-order` (after order creation)
- `order-status-updated` (after order status update)

Frontend listens to these events and refreshes the order list.

# Notes

- CORS is configured to allow `http://localhost:3000`.

