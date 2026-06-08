# AuraEcommerce Backend API

Backend API for AuraEcommerce e-commerce application built with Node.js, Express, and MongoDB.

## Tech Stack

- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Create a `.env` file in the backend directory with:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/aura-ecommerce
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
```

4. Seed the database with sample data:
```bash
node seed.js
```

5. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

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

### Health Check
- `GET /api/health` - API health check

## Query Parameters

### Products Endpoint
- `search` - Text search in name, description, category
- `category` - Filter by category
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `sort` - Sort by: `price_asc`, `price_desc`, or default (newest first)

Example:
```
GET /api/products?search=laptop&category=Computers&minPrice=10000&maxPrice=70000&sort=price_asc
```

## Demo User

After running the seed script, you can login with:
- **Email:** demo@example.com
- **Password:** password123

## Database Models

### User
- email (unique)
- password (hashed)
- name

### Product
- name
- price
- description
- image
- category
- stock

### Order
- user (reference)
- customerName
- address
- mobile
- items (array of products)
- total
- status

## Authentication

Protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Error Handling

All endpoints return JSON responses with appropriate HTTP status codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Server Error
