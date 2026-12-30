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
## Application architecture
**Data Flow:** `React UI → Axios (itemApi.js) → Express Routes → Controller → Mongoose Model → MongoDB Atlas`

- `backend/config/db.js` – MongoDB Atlas connection
- `backend/models/Item.js` – Mongoose schema, enums, and unique SKU indexing
- `backend/controllers/itemController.js` – CRUD and stock adjustment logic
- `backend/routes/itemRoutes.js` – Express API endpoints
- `backend/middleware/errorHandler.js` – Centralized JSON error handling
- `frontend/src/api/itemApi.js` – Axios API client configured for port `5001`
- `frontend/src/components/` – `DashboardStats.jsx`, `ItemTable.jsx`, `ItemFormModal.jsx`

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

## Specific Code0 development activities

**1. Mongoose Schema & Validation**
- **How Code0 helped:** Reviewed `Item.js` fields, `enum` rules, and the unique `sku` index.
- **What I independently verified:** Inserted duplicate SKUs to confirm MongoDB error `11000` returned HTTP `409`.
- **Final outcome:** Strict schema preventing invalid data.

**2. Stock Adjustment API**
- **How Code0 helped:** Structured `IN`/`OUT` logic and numeric validation.
- **What I independently verified:** Dispatched `OUT` with more units than available to confirm `400 Bad Request`.
- **Final outcome:** Reliable adjustments with no negative stock.

**3. Centralized Error Middleware**
- **How Code0 helped:** Refactored error checks into `errorHandler.js`.
- **What I independently verified:** Tested invalid ObjectIds and missing fields against the API.
- **Final outcome:** Consistent JSON error responses.

**4. React ItemFormModal**
- **How Code0 helped:** Managed controlled form state for Create and Edit modes.
- **What I independently verified:** Verified closing Edit mode and reopening Add Item cleared all fields.
- **Final outcome:** Reusable, bug-free form modal.

**5. Debugging & Edge-Case Review**
- **How Code0 helped:** Troubleshot the macOS port `5000` conflict (`HTTP 403`) and UI edge cases.
- **What I independently verified:** Switched the backend to port `5001` and tested CRUD/filter workflows in the browser.
- **Final outcome:** End-to-end stability.

## Testing & known limitations
- **Testing:** Manually verified all CRUD operations, `+5 IN` / `-5 OUT` adjustments, search/status/low-stock filters, duplicate SKU (`409`), negative stock dispatch (`400`), and invalid ObjectId (`400`) responses against MongoDB Atlas and the live UI.
- **Known limitations:** No user authentication or role-based login yet (single-team workspace); quick adjust buttons use fixed increments of `5` units (custom quantities can be edited via the modal).

## Production build
```bash
cd frontend
npm run build
npm run preview
```
The production frontend is generated in `frontend/dist/`. The Express/Node API runs separately with environment variables (`PORT`, `MONGO_URI`) configured on the host.


## Tech stack
React, JavaScript, Vite, Axios, CSS3, Node.js, Express.js, MongoDB Atlas, Mongoose, Code0 VS Code Extension (`frigga.code0`).
