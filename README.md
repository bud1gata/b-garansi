# Warranty & Service Tracker (Pelacak Garansi / WST)

A lightweight, unified **Express.js** web platform that empowers users to easily archive purchase receipts, automatically monitor real-time warranty expirations, and meticulously log the maintenance history of their personal assets and devices.

Built as a pure JavaScript **Express.js + EJS** stack with zero native binary dependencies (no Next.js/SWC/Rust/Tailwind oxide build step), making it ideal for **2nd Gen Intel processors (Sandy Bridge)** and low-resource servers.

## Features
- **Asset Management**: Seamlessly add, edit, and delete devices (laptops, phones, cameras, audio, vehicles) alongside purchase dates and warranty durations.
- **Smart Warranty Tracking**: Dashboard visualizes remaining warranty durations via a traffic-light color system (Green = Active, Yellow = Expiring soon, Red = Expired).
- **Service Logging (IDR Default)**: Keep track of every repair, what the issue was, and total maintenance cost over time, defaulting to **IDR (`Rp`)**.
- **Digital Receipt Vault**: Upload photos/PDFs (JPG, PNG, PDF up to 5MB) of purchase receipts and view them in a built-in lightbox viewer.
- **Bilingual UI (Bahasa Indonesia & English)**: Defaults to **Bahasa Indonesia (`ID`)** with a live **`ID | EN`** language switcher in the navbar.
- **Secure Authentication**: Built-in user registration and JWT-based session management (`bcryptjs`, pure JS).
- **Admin User Management**: Admin panel requires manual approval for new users before they can log in, and allows admins to delete standard users (cascading cleanup of their assets, service logs, and uploaded receipts).

## Tech Stack
- **Server & Frontend:** Node.js + Express.js + EJS + Vanilla CSS/JS
- **Database:** MongoDB (via Mongoose)
- **Authentication:** JSON Web Tokens (JWT) + `bcryptjs`
- **File Uploads:** Multer (Local storage processing in `uploads/`)

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16.x or newer recommended; works on 2nd Gen Intel CPUs without AVX2)
- A [MongoDB Cluster URI](https://www.mongodb.com/) (e.g., MongoDB Atlas, or MongoDB <= 4.4 if self-hosting on a CPU without AVX)

### Installation

1. **Navigate to the project directory**
```bash
cd b-garansi
```

2. **Install Dependencies**
```bash
npm install
```

3. **Environment Configuration**
Copy `.env.example` to `.env` and fill in your MongoDB URI and JWT secret:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/?appName=cluster
JWT_SECRET=supersecretjwtkey123
```

---

## Running the Application

Start the unified Express.js server (serves both the Web UI and `/api/*` endpoints on one port):

```bash
# Production
npm start

# Development (with auto-reload)
npm run dev
```

Open your browser to **[http://localhost:5000](http://localhost:5000)** (or `http://<your-server-ip>:5000`).

> [!IMPORTANT]
> **Admin Account Setup:** By default, new users cannot log in until an Administrator approves their account. To claim the Admin role, register your first account using the exact email address **`admin@wst.com`**.

---

## API Endpoints

| Group | Method & Path | Access | Description |
| :--- | :--- | :--- | :--- |
| **Health** | `GET /api/health` | Public | Server and MongoDB connection status |
| **Auth** | `POST /api/auth/register` | Public | Register a new account (`admin@wst.com` auto-approved as admin) |
| **Auth** | `POST /api/auth/login` | Public | Login and receive JWT token |
| **Auth** | `GET /api/auth/me` | Private | Get current authenticated user |
| **Auth** | `PUT /api/auth/change-password` | Private | Change password for current user |
| **Items** | `GET /api/items` | Private | List all assets for current user |
| **Items** | `POST /api/items` | Private | Create asset (multipart form with optional `receiptImage`) |
| **Items** | `GET /api/items/:id` | Private | Get single asset with populated `services` |
| **Items** | `PUT /api/items/:id` | Private | Update asset (multipart form with optional `receiptImage`) |
| **Items** | `DELETE /api/items/:id` | Private | Delete asset and its service logs |
| **Services** | `GET /api/items/:itemId/services` | Private | List service records for an asset |
| **Services** | `POST /api/items/:itemId/services` | Private | Add service record (currency defaults to `IDR`) |
| **Services** | `DELETE /api/services/:id` | Private | Delete a service record |
| **Admin** | `GET /api/admin/users` | Admin | List all standard users |
| **Admin** | `PUT /api/admin/users/:id/approve` | Admin | Approve a pending user |
| **Admin** | `DELETE /api/admin/users/:id` | Admin | Delete a standard user and their assets, services, and receipts |

---

## Folder Structure
```text
b-garansi/
├── controllers/          # API route handlers (auth, items, services, admin)
├── middleware/           # JWT auth, admin guard, Multer file upload config
├── models/               # Mongoose schemas (User, Item, Service)
├── public/
│   ├── css/              # Custom responsive glassmorphism styles
│   └── js/               # i18n dictionary (ID/EN) & vanilla browser scripts
├── routes/               # Express API routers & web page routes
├── uploads/              # Locally hosted digital receipt images/PDFs
├── views/
│   ├── partials/         # Shared EJS header/navbar & footer
│   └── pages/            # EJS page templates
├── .env.example          # Environment variable template
├── package.json
└── server.js             # Unified Express.js entry point
```

---

## Contact
For any inquiries, feel free to reach out to the project creator:
- **Email:** [me@budiputra.web.id](mailto:me@budiputra.web.id)
