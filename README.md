# MERN Stack E-Commerce Application

A full-stack e-commerce web application built with the **MERN stack** (MongoDB, Express, React, Node.js) — product catalog, cart, Stripe checkout, user accounts, and an admin dashboard with sales analytics.

## Features

### Storefront
- Home, shop, and category browsing pages with product listings
- Product detail pages with image gallery
- Cart with add/remove and quantity handling
- Checkout with **Stripe** payments (success/cancel pages, webhook-verified)
- Shipping details flow
- About, contact, and 404 pages

### Accounts
- Register / login with JWT authentication (httpOnly cookies)
- Password hashing with bcrypt
- Protected routes for signed-in users and admins

### Admin dashboard
- Sales analytics with charts (MUI X Charts / Recharts)
- Product, order, and user management
- Product image uploads via **Cloudinary**

### Backend
- REST API with Express 5, organized as routes → controllers → models
- MongoDB with Mongoose models: `User`, `Product`, `Cart`, `Order`
- Stripe payment + webhook handling (raw-body webhook route)
- Email via Nodemailer, input validation with validator

## Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite 7, React Router 7, Redux Toolkit, Tailwind CSS 4, MUI 7, Axios, Swiper, React Toastify |
| Backend | Node.js, Express 5, Mongoose 9, JWT, bcryptjs, cookie-parser, CORS |
| Database | MongoDB |
| Payments | Stripe |
| Media | Cloudinary |
| Email | Nodemailer |

## Project structure

```
backend/
  server.js          Express app entry point
  routes/            user, product, cart, payment, analytics routes
  controllers/       Route handlers
  models/            User, Product, Cart, Order (Mongoose)
  middleware/        Auth and error handling
  db/                MongoDB connection
  utils/             Helpers (tokens, email, etc.)
frontend/
  src/
    pages/           Home, Shop, ProductDetail, Cart, Login, Register, ...
    components/      Reusable UI components
    dashboard/       Admin dashboard pages and layout
    app/             Redux store
    theme/           MUI theme
```

## API overview

All endpoints are prefixed with `/api/v1`:

| Base route | Purpose |
|---|---|
| `/api/v1/user` | Register, login, logout, profile, admin user management |
| `/api/v1/product` | Product CRUD, listing, categories, reviews |
| `/api/v1/cart` | Cart operations |
| `/api/v1/payment` | Stripe checkout session + webhook |
| `/api/v1/dashboard` | Admin analytics |

## Getting started

Requirements: Node.js 18+, a MongoDB database (local or Atlas), and Stripe + Cloudinary accounts for payments and image uploads.

### 1. Clone

```bash
git clone https://github.com/GhulamSaqlain13/Mern-Stack-Ecommerce-Application.git
cd Mern-Stack-Ecommerce-Application
```

### 2. Backend

```bash
cd backend
npm install
```

Create `backend/config/config.env` with your configuration, for example:

```env
PORT=4000
CLIENT_URL=http://localhost:5173
# plus your MongoDB connection string, JWT secret,
# Stripe keys, Cloudinary credentials, and SMTP settings
```

Then start the API (with auto-reload via nodemon):

```bash
npm run server
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Frontend scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Author

**Ghulam Saqlain** — MERN Stack Developer
[GitHub](https://github.com/GhulamSaqlain13) · [LinkedIn](https://www.linkedin.com/in/ghulam-saqlain13sep)
