# Faith-Pharmasync

Faith-Pharmasync is a production-oriented full-stack Pharmacy Inventory Management System for small and medium pharmacies. It combines a MERN architecture with role-based access control, real-time stock updates, POS sales, supplier management, expiry tracking, audit trails, reporting dashboards, Dockerized deployment, and a polished demo.

<a href="https://faithokonkwor.github.io/Faith-Pharmasync/">
  <img src="/images/app-image.png" width="100%"/>
</a>

---

🔗 **[Live Demo](https://faithokonkwor.github.io/Faith-Pharmasync/)**

</div>

> **Note:** This project is provided for demonstration and educational purposes.

## Table of Contents

- [Highlights](#highlights)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Repository Structure](#repository-structure)
- [Core Capabilities](#core-capabilities)
- [Data Model Overview](#data-model-overview)
- [API Overview](#api-overview)
- [Local Development](#local-development)
- [Docker Deployment](#docker-deployment)
- [GitHub Pages Demo](#github-pages-demo)
- [Environment Variables](#environment-variables)
- [Seed Data](#seed-data)
- [Testing and Quality Checks](#testing-and-quality-checks)
- [Security Notes](#security-notes)
- [Production Deployment Checklist](#production-deployment-checklist)
- [Roadmap](#roadmap)
- [Troubleshooting](#troubleshooting)
- [License](#license)

## Highlights

- **Inventory control:** medicine records, quantities, reorder levels, barcode search, categories, batch numbers, expiry dates, pricing, prescription flags, QR metadata, and image uploads.
- **Real-time operations:** Socket.IO broadcasts stock updates and admin notifications for live multi-user pharmacy workflows.
- **POS and sales:** cashier cart flow, invoice creation, tax/discount handling, receipt printing path, PDF invoice generation, and automatic inventory deduction.
- **Expiry intelligence:** expired item queries, near-expiry windows, low-stock warnings, and inventory movement logs.
- **Role-based access:** JWT authentication, bcrypt password hashing, protected API routes, and roles for Admin, Pharmacist, Cashier, and Inventory Manager.
- **Analytics:** dashboard totals, daily sales, monthly revenue, top-selling medicines, inventory valuation, and CSV export support.
- **Auditability:** audit and inventory log schemas capture sensitive changes and stock movement history.
- **Deployment-ready foundation:** Dockerfile, Docker Compose, Nginx reverse proxy, `.env.example` files, Swagger setup, seed data, and README deployment instructions.
- **GitHub Pages showcase:** static animated demo using a black/yellow visual direction, senior-level layout polish, and source-code footer link.

## Technology Stack

### Frontend Application

- React.js with Create React App
- Redux Toolkit
- React Router DOM
- Axios
- Material UI
- Chart.js via `react-chartjs-2`
- Socket.IO Client
- Local storage for offline draft sales

### Backend API

- Node.js
- Express.js
- MongoDB and Mongoose
- JWT authentication
- bcryptjs password hashing
- Socket.IO
- Multer image uploads
- Express Validator
- Swagger UI / OpenAPI scaffold
- Helmet, CORS, rate limiting, compression, and Mongo sanitization
- PDFKit invoice generation
- QRCode generation
- Winston logging

### DevOps and Tooling

- Docker
- Docker Compose
- Nginx
- dotenv
- Nodemon
- ESLint and Prettier
- Jest and Supertest
- GitHub Pages-ready static demo in `docs/`

## Architecture

Faith-Pharmasync uses a clean layered backend and a componentized React frontend.

```text
Client Browser
  ├─ GitHub Pages static demo in docs/
  └─ CRA operational frontend in frontend/
       ├─ Redux Toolkit state
       ├─ Axios API abstraction
       └─ Socket.IO client

Express API in backend/
  ├─ Routes: HTTP entrypoints
  ├─ Validators: request validation rules
  ├─ Controllers: request/response orchestration
  ├─ Services: business workflows and aggregations
  ├─ Models: Mongoose schemas and indexes
  ├─ Middlewares: auth, validation, uploads, errors, security
  ├─ Sockets: real-time event wiring
  └─ Utils: logging, async handling, API errors

MongoDB
  ├─ Users and roles
  ├─ Medicines and suppliers
  ├─ Sales and invoices
  ├─ Inventory logs
  ├─ Notifications
  └─ Audit logs
```

## Repository Structure

```text
Faith-Pharmasync
├── .gitignore
├── Dockerfile
├── LICENSE
├── README.md
├── backend/
│   ├── .eslintrc.json
│   ├── .prettierrc
│   ├── package.json
│   ├── seed/
│   │   └── seed.js
│   ├── src/
│   │   ├── app.js
│   │   ├── config/
│   │   │   ├── db.js
│   │   │   └── swagger.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── inventoryController.js
│   │   │   ├── medicineController.js
│   │   │   ├── reportController.js
│   │   │   ├── saleController.js
│   │   │   ├── supplierController.js
│   │   │   └── userController.js
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.js
│   │   │   ├── errorMiddleware.js
│   │   │   ├── upload.js
│   │   │   └── validate.js
│   │   ├── models/
│   │   │   ├── AuditLog.js
│   │   │   ├── InventoryLog.js
│   │   │   ├── Invoice.js
│   │   │   ├── Medicine.js
│   │   │   ├── Notification.js
│   │   │   ├── Sale.js
│   │   │   ├── Supplier.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── inventoryRoutes.js
│   │   │   ├── medicineRoutes.js
│   │   │   ├── reportRoutes.js
│   │   │   ├── saleRoutes.js
│   │   │   ├── supplierRoutes.js
│   │   │   └── userRoutes.js
│   │   ├── server.js
│   │   ├── services/
│   │   │   ├── auditService.js
│   │   │   ├── inventoryService.js
│   │   │   ├── notificationService.js
│   │   │   ├── reportService.js
│   │   │   └── saleService.js
│   │   ├── sockets/
│   │   │   └── socket.js
│   │   ├── tests/
│   │   │   └── auth.test.js
│   │   ├── utils/
│   │   │   ├── apiError.js
│   │   │   ├── asyncHandler.js
│   │   │   └── logger.js
│   │   └── validators/
│   │       ├── authValidators.js
│   │       ├── medicineValidators.js
│   │       └── saleValidators.js
│   └── uploads/
│       └── .gitkeep
├── docker-compose.yml
├── docs/
│   ├── .nojekyll
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── frontend/
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.jsx
│       ├── components/
│       │   └── common/
│       │       ├── ErrorBoundary.jsx
│       │       ├── MetricCard.jsx
│       │       └── ProtectedRoute.jsx
│       ├── hooks/
│       │   ├── useDebounce.js
│       │   └── useSocketNotifications.js
│       ├── index.js
│       ├── layouts/
│       │   └── AppLayout.jsx
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── Inventory.jsx
│       │   ├── Login.jsx
│       │   ├── POS.jsx
│       │   ├── Reports.jsx
│       │   ├── Settings.jsx
│       │   ├── Suppliers.jsx
│       │   └── Users.jsx
│       ├── redux/
│       │   ├── slices/
│       │   │   ├── authSlice.js
│       │   │   ├── medicineSlice.js
│       │   │   ├── salesSlice.js
│       │   │   └── uiSlice.js
│       │   └── store.js
│       └── services/
│           ├── api.js
│           └── socket.js
├── images/
│   └── app-image.png
├── nginx/
│   └── default.conf
└── package.json
```

## Core Capabilities

### Authentication and Authorization

- Login endpoint returns signed JWTs.
- Passwords are hashed through bcryptjs before persistence.
- Protected routes require a `Bearer` token.
- Role checks support Admin, Pharmacist, Cashier, and Inventory Manager.
- Permission middleware is available for future granular policies.

### Medicine Management

Medicine records include:

- name and generic name
- barcode
- category
- batch number
- supplier reference
- branch key
- quantity and reorder level
- unit and selling prices
- expiry and manufacture dates
- dosage
- storage information
- prescription-required flag
- optional image URL
- generated QR code data URL

Supported workflows include create, read, update, soft delete, text search, barcode lookup, category filtering, expiry filtering, pagination, and image upload.

### Inventory Management

- Manual stock adjustments.
- Inventory movement history.
- Low-stock notifications.
- Expired and near-expiry queries.
- Real-time Socket.IO inventory update events.
- Automatic deduction after sales.
- Branch-aware log entries.

### Sales and POS

- Add medicines to a POS cart.
- Preserve offline draft cart state in local storage.
- Create sales invoices through the backend.
- Calculate tax and discounts.
- Deduct inventory inside the sales workflow.
- Generate PDF invoice files.
- Generate QR metadata for invoices.
- Broadcast sale events to admins.

### Supplier Management

- Supplier CRUD APIs.
- Company name, contact person, phone, email, and address fields.
- Payment balance and purchase history fields for future purchase-order workflows.

### Reports and Analytics

- Dashboard summary cards.
- Monthly sales aggregation.
- Top-selling medicines aggregation.
- Inventory valuation aggregation.
- CSV export endpoint.
- Frontend Chart.js visualizations.

### Notifications and Audit Trails

- Notification model for low-stock, expiry, sale, and system messages.
- Real-time admin alert broadcasts.
- Audit log model for sensitive domain mutations.
- Medicine create/update/delete paths write audit entries.

## Data Model Overview

| Model | Purpose |
| --- | --- |
| `User` | Staff identity, role, permissions, active status, and login metadata. |
| `Medicine` | Inventory master record with barcode, supplier, branch, stock, price, expiry, and prescription data. |
| `Supplier` | Supplier contact, balance, and purchase history information. |
| `Sale` | POS transaction with invoice number, cashier, customer, items, totals, payment method, and status. |
| `Invoice` | Generated invoice metadata including PDF path and QR code. |
| `InventoryLog` | Stock movement ledger for purchases, sales, adjustments, returns, and expired items. |
| `Notification` | User/admin alerts for low stock, expiry reminders, sale events, and system messages. |
| `AuditLog` | Change history for sensitive records. |

## API Overview

Base API path: `/api`

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| `POST` | `/auth/login` | Authenticate and receive JWT. | Public |
| `POST` | `/auth/register` | Create staff user. | Admin |
| `POST` | `/auth/logout` | Client-side logout helper response. | Protected |
| `GET` | `/auth/me` | Return current authenticated user. | Protected |
| `GET` | `/medicines` | Search, filter, and paginate medicines. | Protected |
| `POST` | `/medicines` | Create medicine with optional image upload. | Admin / Inventory Manager / Pharmacist |
| `GET` | `/medicines/:id` | Retrieve medicine details. | Protected |
| `PUT` | `/medicines/:id` | Update medicine fields. | Admin / Inventory Manager / Pharmacist |
| `DELETE` | `/medicines/:id` | Soft-delete medicine. | Admin / Inventory Manager |
| `GET` | `/inventory/alerts` | Get low-stock, expired, and near-expiry alerts. | Protected |
| `GET` | `/inventory/logs` | Get inventory movement logs. | Protected |
| `POST` | `/inventory/adjust` | Adjust inventory manually. | Admin / Inventory Manager |
| `GET` | `/suppliers` | List suppliers. | Protected |
| `POST` | `/suppliers` | Create supplier. | Admin / Inventory Manager |
| `PUT` | `/suppliers/:id` | Update supplier. | Admin / Inventory Manager |
| `DELETE` | `/suppliers/:id` | Delete supplier. | Admin |
| `POST` | `/sales` | Create sale and deduct stock. | Admin / Pharmacist / Cashier |
| `GET` | `/sales` | Sales history. | Protected |
| `GET` | `/sales/daily` | Daily sales report. | Protected |
| `GET` | `/reports/dashboard` | Dashboard summary cards. | Admin / Inventory Manager / Pharmacist |
| `GET` | `/reports/analytics` | Chart-ready analytics data. | Admin / Inventory Manager / Pharmacist |
| `GET` | `/reports/export/monthly-sales.csv` | CSV export. | Admin / Inventory Manager / Pharmacist |
| `GET` | `/users` | List users. | Admin |
| `PUT` | `/users/:id` | Update user. | Admin |

Swagger UI is mounted at `/api/docs` when the backend is running.

## Local Development

### Prerequisites

- Node.js 20+
- npm 10+
- MongoDB 6+ or Docker
- Git

### 1. Clone and install

```bash
git clone (repo url)
npm install --prefix backend
npm install --prefix frontend
```

### 2. Configure backend environment

```bash
cp backend/.env.example backend/.env
```

Update `backend/.env` with a secure `JWT_SECRET` and your MongoDB connection string.

### 3. Seed demo data

```bash
npm run seed --prefix backend
```

### 4. Start backend

```bash
npm run dev --prefix backend
```

The API runs on `http://localhost:5000` by default.

### 5. Start frontend

```bash
cp frontend/.env.example frontend/.env
npm start --prefix frontend
```

The CRA app runs on `http://localhost:3000` by default.

### Demo credentials

After seeding:

- **Email:** `admin@aaith-pharmasync.local`
- **Password:** `Password123!`

## Docker Deployment

Start the complete local stack:

```bash
docker compose up --build
```

Services:

- `mongo` — MongoDB database, exposed on port `27017`.
- `api` — Express API, exposed on port `5000`.
- `nginx` — reverse proxy, exposed on port `80`.

Nginx proxies:

- `/api/` to the API service.
- `/socket.io/` to the API service with WebSocket upgrade headers.
- `/` to the application service.

Persistent Docker volumes are declared for MongoDB data and uploaded files.

## GitHub Pages Demo

The `docs/` folder contains a static, animated product demo designed for GitHub Pages. It includes:

- black/yellow visual direction and branded gradients
- animated dashboard metrics
- floating POS and alert cards
- workflow and analytics sections
- responsive mobile layout
- centered footer containing:
  - `© 2020 Faith Okonkwor.`
  - `For demonstration purposes only.`
  - `View Source Code` with a GitHub SVG icon linked to `https://github.com/faithokonkwor/Faith-Pharmasync`

To publish it:

1. Push the repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the default branch.
5. Select the `/docs` folder.
6. Save and wait for GitHub Pages to publish.

A `.nojekyll` file is included so GitHub Pages serves static assets directly.

## Environment Variables

### Backend (`backend/.env`)

| Variable | Example | Description |
| --- | --- | --- |
| `NODE_ENV` | `development` | Runtime environment. |
| `PORT` | `5000` | Backend API port. |
| `MONGO_URI` | `mongodb://localhost:27017/faith-pharmasync` | MongoDB connection string. |
| `JWT_SECRET` | `replace-this` | Secret used to sign JWTs. Must be strong in production. |
| `JWT_EXPIRES_IN` | `1d` | JWT expiration window. |
| `CLIENT_URL` | `http://localhost:3000` | Allowed frontend origin for CORS and sockets. |
| `LOW_STOCK_THRESHOLD` | `10` | Default low-stock threshold reference. |
| `TAX_RATE` | `0.07` | Default sales tax rate. |
| `UPLOAD_DIR` | `uploads` | Uploaded image/invoice directory. |

### Frontend (`frontend/.env`)

| Variable | Example | Description |
| --- | --- | --- |
| `REACT_APP_API_URL` | `http://localhost:5000/api` | Backend API base URL. |
| `REACT_APP_SOCKET_URL` | `http://localhost:5000` | Socket.IO server URL. |

## Seed Data

The seed script creates:

- an Admin user
- a sample supplier
- sample medicines including one low-stock item

Run it with:

```bash
npm run seed --prefix backend
```

The script clears existing users, suppliers, and medicines before inserting seed records, so avoid running it against production data.

## Testing and Quality Checks

Backend unit tests:

```bash
npm test --prefix backend
```

Backend linting:

```bash
npm run lint --prefix backend
```

Frontend production build:

```bash
npm run build --prefix frontend
```

Static GitHub Pages demo sanity check example:

```bash
python3 -m http.server 4173 --directory docs
curl -I http://127.0.0.1:4173/
```

## Security Notes

- Always replace `JWT_SECRET` with a high-entropy secret in production.
- Use HTTPS for all deployed environments.
- Put MongoDB on a private network; do not expose it publicly.
- Keep uploaded files on persistent storage with file type and size restrictions.
- Use environment-specific CORS origins rather than `*`.
- Rotate secrets periodically.
- Review dependency audit output before production release.
- Add refresh-token rotation or short-lived access tokens for high-security deployments.
- Add server-side permission policies for every sensitive operation as the system grows.

## Production Deployment Checklist

- [ ] Configure production `.env` values.
- [ ] Replace demo JWT secret.
- [ ] Configure a managed MongoDB cluster or secured self-hosted MongoDB.
- [ ] Enable automated database backups.
- [ ] Mount `uploads/` to persistent object or block storage.
- [ ] Configure HTTPS termination at Nginx, a load balancer, or a reverse proxy.
- [ ] Set production CORS origin to the deployed frontend URL.
- [ ] Configure log retention and monitoring.
- [ ] Add an SMTP/SMS provider for external notifications.
- [ ] Add CI checks for tests, linting, and frontend builds.
- [ ] Review role permissions with pharmacy stakeholders.

## Roadmap

The scaffold includes foundations for the following enhancements:

- purchase order generation
- supplier payment workflows
- branch transfer workflows
- backup and restore UI
- email and SMS notifications
- AI-based stock prediction
- OCR medicine scanning
- insurance billing integrations
- richer Swagger annotations per endpoint
- deeper integration tests backed by a dedicated test database
- CI/CD deployment pipeline

## Troubleshooting

### MongoDB connection fails

Confirm `MONGO_URI` is correct and MongoDB is running. If using Docker Compose, ensure the `mongo` service is healthy.

### Login fails after seeding

Run the seed command again and confirm you are using `admin@Faith-Pharmasync.local` with `Password123!`.

### Frontend cannot reach API

Check `frontend/.env` and ensure `REACT_APP_API_URL` points to the running backend. Restart CRA after changing environment variables.

### Socket updates do not appear

Confirm `REACT_APP_SOCKET_URL` points to the backend origin and Nginx is forwarding `/socket.io/` with WebSocket upgrade headers.

### GitHub Pages assets do not load

Use the included `.nojekyll` file, publish from the `/docs` folder, and keep asset paths relative (`./styles.css`, `./app.js`).

## License

This project is provided for demonstration and educational purposes and is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.
