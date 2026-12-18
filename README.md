# StockFlow – Inventory & Dispatch Tracker

StockFlow is a full-stack MERN application for tracking raw materials, finished goods, approval statuses, quick stock adjustments, and low-stock alerts without relying on scattered spreadsheets or notebooks.

## Current capabilities
- React (Vite) frontend with Axios API integration and responsive dashboard UI
- Node.js + Express.js REST API with centralized error handling
- MongoDB Atlas database integration via Mongoose ODM
- Full CRUD operations for inventory items (SKU, name, category, quantity, unit, reorder level, status)
- Status workflow (`Pending Approval`, `Approved`, `Dispatched`)
- Quick stock adjustments (`+5 IN` restock / `-5 OUT` dispatch) with server-side negative stock prevention
- Real-time dashboard KPIs: Total SKUs, Low Stock Alerts, and Pending Approvals
- Search by SKU/name, filter by status, and `Low Stock Only` toggle
- Server-side validation preventing duplicate SKUs (`409`), negative stock (`400`), invalid ObjectIds (`400`), and missing required fields (`400`)

## Requirements
- Node.js 18+ (20 LTS recommended)
- npm
- MongoDB Atlas cluster (or local MongoDB instance)
- Code0 VS Code Extension (`frigga.code0`)

## Run in VS Code
1. Clone the repository and open the `stockflow-mern` folder in VS Code:
   ```bash
   git clone [https://github.com/Rushi211011/stockflow-mern.git](https://github.com/Rushi211011/stockflow-mern.git)
   cd stockflow-mern
   ```
2. Open **Terminal → New Terminal** in the project root and install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Configure environment variables. Copy `backend/.env.example` to `backend/.env` and add your MongoDB Atlas connection string:
   ```env
   PORT=5001
   MONGO_URI=your_mongodb_atlas_connection_string
   ```
   *(Port `5001` is used to avoid conflict with macOS AirPlay Receiver on port `5000`. Keep `.env` private and never commit it.)*
4. Start the backend server:
   ```bash
   npx nodemon server.js
   ```
   API health check: `http://localhost:5001/` (returns `{"message":"StockFlow API is running"}`).
5. Open a **second terminal** in VS Code, install frontend dependencies, and start Vite:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
6. Open `http://localhost:5173/` in your browser.

## AI development experience (Code0)
I used the **Code0 VS Code Extension (`frigga.code0`)** during development to assist with Mongoose schema constraints, Express controller logic, centralized error handling, React modal state management, and debugging. Every suggestion was independently tested against the live MongoDB Atlas database and frontend UI before keeping it in the codebase.


## Production build
```bash
cd frontend
npm run build
npm run preview
```
The production frontend is generated in `frontend/dist/`. The Express/Node API runs separately with environment variables (`PORT`, `MONGO_URI`) configured on the host.


## Tech stack
React, JavaScript, Vite, Axios, CSS3, Node.js, Express.js, MongoDB Atlas, Mongoose, Code0 VS Code Extension (`frigga.code0`).