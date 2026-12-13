# Warranty & Service Tracker (WST)

A lightweight, unified **Express.js** web platform that empowers users to easily archive purchase receipts, automatically monitor real-time warranty expirations, and meticulously log the maintenance history of their personal assets and devices.

Converted to a pure JavaScript **Express.js + EJS** stack with zero native binary dependencies (no Next.js/SWC/Rust/Tailwind oxide build step), making it ideal for **2nd Gen Intel processors (Sandy Bridge)** and low-resource servers.

## Features
- **Asset Management**: Seamlessly add devices (laptops, phones, cameras, vehicles) alongside purchase dates and warranty durations.
- **Smart Warranty Tracking**: Dashboard visualizes remaining warranty durations via a traffic-light color system (Green = Active, Yellow = Expiring soon, Red = Expired).
- **Service Logging**: Keep track of every repair, what the issue was, and total cost over time.
- **Digital Receipt Vault**: Upload photos/PDFs of your purchase receipts to a lightbox viewer so you never lose them when claiming warranties.
- **Secure Authentication**: Built-in user registration and JWT-based session management (`bcryptjs`, pure JS).
- **Admin Approval Workflow**: Admin dashboard requires manual approval for new users before they can log in.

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

## Folder Structure
```text
b-garansi/
├── controllers/          # API route handlers (auth, items, services, admin)
├── middleware/           # JWT auth, admin guard, Multer file upload config
├── models/               # Mongoose schemas (User, Item, Service)
├── public/
│   ├── css/              # Custom responsive glassmorphism styles
│   └── js/               # Vanilla browser scripts for each page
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
