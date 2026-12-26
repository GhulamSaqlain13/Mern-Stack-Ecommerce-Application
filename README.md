<div align="center">

# 🛒 MERN Stack E-Commerce Application

A modern, full-featured e-commerce platform built with the **MERN stack**

[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

[![Stripe](https://img.shields.io/badge/Stripe-008CDD?style=flat-square&logo=stripe&logoColor=white)](https://stripe.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![MUI](https://img.shields.io/badge/MUI-007FFF?style=flat-square&logo=mui&logoColor=white)](https://mui.com/)

[Features](#-features) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [API](#-api-overview) • [Author](#-author)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🏪 Storefront
- Home, shop & category browsing
- Product detail pages with image gallery
- Shopping cart with quantity handling
- **Stripe** checkout with webhooks
- Shipping details flow
- About, contact & 404 pages

</td>
<td width="50%">

### 🔐 Authentication
- Register / login with JWT (httpOnly cookies)
- Password hashing with bcrypt
- Protected routes for users & admins
- Persistent sessions

</td>
</tr>
<tr>
<td width="50%">

### 📊 Admin Dashboard
- Sales analytics with charts
- Product, order & user management
- Image uploads via **Cloudinary**
- Real-time insights

</td>
<td width="50%">

### ⚡ Backend API
- REST API with Express 5
- MongoDB with Mongoose ODM
- Stripe payment integration
- Email notifications via Nodemailer

</td>
</tr>
</table>

---

## 🛠 Tech Stack

<table>
<tr>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=react" width="48" height="48" alt="React" />
<br>React 19
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=vite" width="48" height="48" alt="Vite" />
<br>Vite 7
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=tailwind" width="48" height="48" alt="Tailwind" />
<br>Tailwind 4
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=redux" width="48" height="48" alt="Redux" />
<br>Redux
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=materialui" width="48" height="48" alt="MUI" />
<br>MUI 7
</td>
</tr>
<tr>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=nodejs" width="48" height="48" alt="Node.js" />
<br>Node.js
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=express" width="48" height="48" alt="Express" />
<br>Express 5
</td>
<td align="center" width="96">
<img src="https://skillicons.dev/icons?i=mongodb" width="48" height="48" alt="MongoDB" />
<br>MongoDB
</td>
<td align="center" width="96">
<img src="https://cdn.simpleicons.org/stripe/008CDD" width="48" height="48" alt="Stripe" />
<br>Stripe
</td>
<td align="center" width="96">
<img src="https://cdn.simpleicons.org/cloudinary/3448C5" width="48" height="48" alt="Cloudinary" />
<br>Cloudinary
</td>
</tr>
</table>

---

## 📁 Project Structure

```
📦 mern-ecommerce
├── 🔧 backend/
│   ├── server.js           # Express app entry point
│   ├── routes/             # API route definitions
│   ├── controllers/        # Route handlers
│   ├── models/             # Mongoose schemas (User, Product, Cart, Order)
│   ├── middleware/         # Auth & error handling
│   ├── db/                 # MongoDB connection
│   └── utils/              # Helpers (tokens, email, etc.)
│
└── 🎨 frontend/
    └── src/
        ├── pages/          # Home, Shop, Cart, Login, Register...
        ├── components/     # Reusable UI components
        ├── dashboard/      # Admin dashboard
        ├── app/            # Redux store
        └── theme/          # MUI theme config
```

---

## 🔌 API Overview

All endpoints are prefixed with `/api/v1`

| Endpoint | Description |
|:---------|:------------|
| `🔑 /user` | Register, login, logout, profile, admin user management |
| `📦 /product` | Product CRUD, listing, categories, reviews |
| `🛒 /cart` | Cart operations (add, remove, update) |
| `💳 /payment` | Stripe checkout session + webhook |
| `📊 /dashboard` | Admin analytics & insights |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+
- **MongoDB** (local or Atlas)
- **Stripe** account
- **Cloudinary** account

### 1️⃣ Clone the repository

```bash
git clone https://github.com/GhulamSaqlain13/Mern-Stack-Ecommerce-Application.git
cd Mern-Stack-Ecommerce-Application
```

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create `backend/config/config.env`:

```env
PORT=4000
CLIENT_URL=http://localhost:5173

# MongoDB
MONGO_URI=your_mongodb_connection_string

# JWT
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d

# Stripe
STRIPE_SECRET_KEY=your_stripe_secret
STRIPE_WEBHOOK_SECRET=your_webhook_secret

# Cloudinary
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# SMTP (Email)
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your_email
SMTP_PASS=your_password
```

Start the server:

```bash
npm run server
```

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser 🎉

---

## 📜 Available Scripts

### Frontend

| Command | Description |
|:--------|:------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

### Backend

| Command | Description |
|:--------|:------------|
| `npm run server` | Start with nodemon (dev) |
| `npm start` | Start without auto-reload |

---

## 🐳 Docker

Run the entire stack with Docker Compose:

```bash
docker-compose up -d
```

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

## 👨‍💻 Author

**Ghulam Saqlain** — MERN Stack Developer

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/GhulamSaqlain13)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ghulam-saqlain13sep)

---

<sub>⭐ Star this repo if you found it helpful!</sub>

</div>
