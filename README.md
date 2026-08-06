# Multi-Store-Order-Management-System
Build a mini order management system supporting multiple store application using  Next.js, React, Node.js, and a database
,Next.js (App Router) frontend for managing orders in real time using Socket.IO.

# Prerequisites

- Node.js (v18+ recommended)

# Backend Setup (required)

1. Go to backend folder:
   - `cd backend`
2. Install dependencies:
   - `npm install`
3. Create environment file:
   - Create `backend/.env` and set:
     - `MONGO_URI=your_mongodb_connection_string`
     - `PORT=5000`
4. Start backend:
   - `npm run dev`

Backend runs on:
- `http://localhost:5000`

# Frontend Setup

1. Go to frontend folder:
   - `cd frontend`
2. Install dependencies:
   - `npm install`
3. Start frontend:
   - `npm run dev`

Frontend runs on:
- `http://localhost:3000`

# How to run both together

Open two terminals:

**Backend**
- `cd backend`
- `npm run dev`

**Frontend**
- `cd frontend`
- `npm run dev`

# Technologies used

- Next.js
- React
- Express (backend)
- MongoDB (database)
- Socket.IO (real-time updates)

# Notes

- The frontend expects the backend at `http://localhost:5000` (see `src/services/api.js` and `src/socket/socket.js`).

