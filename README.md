# AuraEcommerce - Full Stack E-Commerce Application

A complete, fully-functional mini e-commerce store built with **Angular 17**, **Node.js**, **Express**, and **MongoDB** with professional animations and modern web development practices.

## 🚀 Project Overview

This project is a comprehensive full-stack e-commerce application developed as part of the Full Stack Developer Assessment. It features a complete backend API, database integration, JWT authentication, and a beautiful, animated frontend.

## 💻 Technology Stack

### Frontend
- **Angular 17** (Standalone Components)
- **Bootstrap 5** - UI Framework
- **Angular Animations API** - Professional animations
- **RxJS** - Reactive programming
- **TypeScript** - Type-safe development

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## ✨ Features

### Core Features
✅ User Authentication (Login/Register with JWT)  
✅ Product Listing with Search & Filter  
✅ Product Details Page  
✅ Shopping Cart Management  
✅ Checkout & Order Placement  
✅ Responsive Design (Mobile, Tablet, Desktop)  

### Advanced Features
✅ JWT Authentication Implementation  
✅ Product Search Functionality  
✅ Category Filtering  
✅ RESTful API Design  
✅ Professional Animations & Visual Effects  
✅ Loading States & Error Handling  
✅ Form Validation  

## 📦 Installation & Setup

### Prerequisites
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - Choose one:
  - Local: [Download MongoDB Community](https://www.mongodb.com/try/download/community)
  - Cloud: [MongoDB Atlas Free Tier](https://www.mongodb.com/cloud/atlas)
- **npm** (comes with Node.js)

### Quick Setup (5 Minutes)

#### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file with your MongoDB connection
# For Local MongoDB:
echo PORT=3000 > .env
echo MONGODB_URI=mongodb://localhost:27017/aura-ecommerce >> .env
echo JWT_SECRET=your_super_secret_jwt_key_12345 >> .env
echo JWT_EXPIRE=7d >> .env

# For MongoDB Atlas, edit .env and use your connection string:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/aura-ecommerce

# Seed database with sample data
npm run seed

# Start backend server
npm start
```

Backend API will run at: `http://localhost:3000`

#### 2. Frontend Setup (New Terminal)

```bash
# Navigate to project root
cd ..

# Install dependencies
npm install

# Start development server
npm start
```

Frontend will run at: `http://localhost:4200`

### 📖 Detailed Setup Guide

For complete step-by-step instructions including MongoDB setup, troubleshooting, and testing, see:
**[SETUP_GUIDE.md](./SETUP_GUIDE.md)** ← Click here for detailed guide

## 🎯 Quick Start

1. Start MongoDB (if using local installation)
2. Start backend server: `cd backend && npm start`
3. Start frontend: `npm start` (from root directory)
4. Open browser: `http://localhost:4200`

## 🔐 Demo Credentials

**Email:** demo@example.com  
**Password:** password123

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Products
- `GET /api/products` - Get all products (supports search, filter, sort)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Protected)
- `PUT /api/products/:id` - Update product (Protected)
- `DELETE /api/products/:id` - Delete product (Protected)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders (Protected)
- `GET /api/orders/:id` - Get order by ID (Protected)
- `PUT /api/orders/:id/status` - Update order status (Protected)

## 🎨 Animations & Visual Effects

- Card hover effects with lift animation
- Button hover and active states
- Input focus animations
- Alert slide-down animations
- Loading spinners
- Smooth transitions
- Image zoom on hover
- Navbar underline animation

## 📁 Project Structure

```
AuraEcommerce_Angular/
├── backend/              # Backend API
│   ├── config/          # Database configuration
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   └── server.js        # Express server
├── src/                 # Frontend Angular app
│   ├── app/
│   │   ├── animations/  # Animation definitions
│   │   ├── interceptors/# HTTP interceptors
│   │   ├── models/      # TypeScript interfaces
│   │   ├── pages/       # Page components
│   │   └── services/    # Angular services
│   └── environments/    # Environment configs
└── PROJECT_DOCUMENTATION.md
```

## 📖 Documentation

For detailed documentation, see [PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md)

## 🚀 Deployment

### Frontend
Build for production:
```bash
ng build --configuration production
```
Deploy to: Vercel, Netlify, Firebase Hosting, AWS S3

### Backend
Deploy to: Heroku, AWS EC2, DigitalOcean, Railway  
Use MongoDB Atlas for production database

## 📝 License

This project is created for assessment purposes.

---

**Developed for Full Stack Developer Assessment**  
**© 2026 AuraEcommerce**
