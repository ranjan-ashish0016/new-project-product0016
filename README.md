# Productr — Full Stack Developer Assignment
**Orufy Technologies Pvt. Ltd.**

A product listing platform built with React, Node.js/Express, and MongoDB.

---

## Project Structure

```
productr/
├── backend/                  # Node.js + Express API
│   ├── controllers/
│   │   ├── authController.js
│   │   └── productController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Product.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── productRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── frontend/                 # React.js
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Sidebar.jsx
    │   │   ├── TopBar.jsx
    │   │   ├── ProductCard.jsx
    │   │   ├── ProductModal.jsx
    │   │   ├── DeleteModal.jsx
    │   │   └── Toast.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── hooks/
    │   │   └── useProducts.js
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── OtpPage.jsx
    │   │   ├── HomePage.jsx
    │   │   └── ProductsPage.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

---

## Setup & Run

### Prerequisites
- Node.js >= 18
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Environment Variables (backend/.env)

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/productr
JWT_SECRET=your_super_secret_key_here
CLIENT_URL=http://localhost:5173
```

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/send-otp | Send OTP to email/phone |
| POST | /api/auth/verify-otp | Verify OTP, returns JWT |
| GET | /api/auth/me | Get current user (protected) |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | Get all products (mine) |
| POST | /api/products | Create a product |
| PUT | /api/products/:id | Update a product |
| DELETE | /api/products/:id | Delete a product |
| PATCH | /api/products/:id/publish | Toggle publish status |

---

## Features Implemented

- OTP-based login (email or phone)
- JWT authentication with protected routes
- Full CRUD for products
- Publish / Unpublish toggle
- Image upload support (base64 or URL)
- Published / Unpublished tabs on Home
- Delete with confirmation modal
- Toast notifications
- Form validation (frontend + backend)
- MongoDB schemas with Mongoose
- Axios service layer with auth interceptors
