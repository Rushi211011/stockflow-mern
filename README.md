# StockFlow — Inventory & Dispatch Tracker (MERN Stack)

## 1. Project Name & Description
**StockFlow** is a full-stack inventory and dispatch management application built with the MERN stack. It solves a practical problem faced by small manufacturing and packaging units: tracking raw materials, finished goods, approval statuses, and low-stock alerts without relying on scattered spreadsheets or notebooks.

## 2. Features & Functionality
- **Inventory Dashboard:** Real-time summary cards showing Total SKUs, Low Stock Alerts, and Pending Approvals.
- **Full CRUD Operations:** Create, view, edit, and delete inventory items with SKU, category, quantity, unit, reorder level, and status.
- **Quick Stock Adjustments:** One-click `+5 IN` (restock) and `-5 OUT` (dispatch) actions backed by server-side stock checks.
- **Search & Filtering:** Search by SKU or item name, filter by approval status (`Pending Approval`, `Approved`, `Dispatched`), and toggle `Low Stock Only`.
- **Validation & Error Handling:** Prevents duplicate SKUs (`409 Conflict`), negative stock dispatches (`400 Bad Request`), invalid MongoDB ObjectIds (`400`), and missing required fields (`400`).

## 3. Technologies Used
- **Frontend:** React.js (Vite), Axios, CSS3
- **Backend:** Node.js, Express.js, CORS, dotenv
- **Database:** MongoDB Atlas with Mongoose ODM
- **AI Development Tool:** Code0 VS Code Extension (`frigga.code0`)

## 4. Application Architecture
**Data Flow:** `React UI → Axios (itemApi.js) → Express Routes → Controller → Mongoose Model → MongoDB Atlas`

```text
stockflow-mern/
├── backend/
│   ├── config/db.js              # MongoDB connection
│   ├── controllers/itemController.js
│   ├── middleware/errorHandler.js
│   ├── models/Item.js            # Mongoose schema & validation
│   ├── routes/itemRoutes.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/itemApi.js
│   │   ├── components/
│   │   │   ├── DashboardStats.jsx
│   │   │   ├── ItemFormModal.jsx
│   │   │   └── ItemTable.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
├── screenshots/
└── README.md