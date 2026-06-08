# AuraEcommerce - Complete Setup Guide

This guide will walk you through setting up the complete AuraEcommerce application from scratch.

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

1. **Node.js** (v14 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **MongoDB** (Choose one option):
   - **Option A: Local MongoDB Installation** (Recommended for development)
     - Download from: https://www.mongodb.com/try/download/community
   - **Option B: MongoDB Atlas** (Cloud-based, free tier available)
     - Sign up at: https://www.mongodb.com/cloud/atlas

3. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

4. **Git** (optional, for cloning)
   - Download from: https://git-scm.com/

---

## 🗄️ Database Setup

### Option A: Local MongoDB Setup (Windows)

1. **Install MongoDB Community Server**
   - Download from: https://www.mongodb.com/try/download/community
   - Run the installer
   - Choose "Complete" installation
   - Install MongoDB as a Service (recommended)
   - Install MongoDB Compass (GUI tool) when prompted

2. **Verify MongoDB is Running**
   ```bash
   # Open Command Prompt and run:
   mongosh
   ```
   - If you see MongoDB shell, it's working!
   - Type `exit` to close the shell

3. **MongoDB Connection String**
   ```
   mongodb://localhost:27017/aura-ecommerce
   ```

### Option B: MongoDB Atlas Setup (Cloud)

1. **Create MongoDB Atlas Account**
   - Go to: https://www.mongodb.com/cloud/atlas
   - Sign up for free

2. **Create a Cluster**
   - Click "Build a Database"
   - Choose "FREE" tier (M0)
   - Select a cloud provider and region
   - Click "Create Cluster"

3. **Create Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Username: `aurauser`
   - Password: `aurapass123` (or your choice)
   - User Privileges: "Read and write to any database"
   - Click "Add User"

4. **Whitelist Your IP Address**
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address" button
   - In the "Access List Entry" field, enter: `0.0.0.0/0`
   - In the "Comment" field (optional), enter: `Allow all IPs for development`
   - Click "Confirm"
   
   **Note:** `0.0.0.0/0` allows access from anywhere. For production, use your specific IP address instead.

5. **Get Connection String**
   - Go to "Database" → Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your actual password
   - Example: `mongodb+srv://aurauser:aurapass123@cluster0.xxxxx.mongodb.net/aura-ecommerce?retryWrites=true&w=majority`

---

## 🚀 Project Setup

### Step 1: Download/Clone the Project

If you have the project folder, navigate to it:
```bash
cd c:\Users\ej190\Downloads\AuraEcommerce_Angular
```

### Step 2: Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install backend dependencies:**
   ```bash
   npm install
   ```
   
   This will install:
   - express
   - mongoose
   - cors
   - dotenv
   - bcryptjs
   - jsonwebtoken
   - express-validator

3. **Configure Environment Variables:**
   
   Create a file named `.env` in the `backend` folder with the following content:

   **For Local MongoDB:**
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/aura-ecommerce
   JWT_SECRET=your_super_secret_jwt_key_change_in_production_12345
   JWT_EXPIRE=7d
   ```

   **For MongoDB Atlas:**
   ```env
   PORT=3000
   MONGODB_URI=mongodb+srv://aurauser:aurapass123@cluster0.xxxxx.mongodb.net/aura-ecommerce?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_jwt_key_change_in_production_12345
   JWT_EXPIRE=7d
   ```

   ⚠️ **Important:** Replace the MongoDB URI with your actual connection string!

4. **Seed the Database with Sample Data:**
   ```bash
   npm run seed
   ```
   
   You should see:
   ```
   MongoDB Connected
   Cleared existing data
   Products seeded successfully
   Demo user created (email: demo@example.com, password: password123)
   Database seeded successfully!
   ```

5. **Start the Backend Server:**
   ```bash
   npm start
   ```
   
   You should see:
   ```
   MongoDB Connected: localhost (or your Atlas cluster)
   Server is running on port 3000
   ```

   ✅ Backend is now running at: `http://localhost:3000`

   **Keep this terminal window open!**

### Step 3: Frontend Setup

1. **Open a NEW terminal/command prompt**

2. **Navigate to project root directory:**
   ```bash
   cd c:\Users\ej190\Downloads\AuraEcommerce_Angular
   ```

3. **Install frontend dependencies:**
   ```bash
   npm install
   ```
   
   This will install:
   - Angular 17
   - Bootstrap 5
   - RxJS
   - TypeScript
   - And other Angular dependencies

4. **Start the Frontend Development Server:**
   ```bash
   npm start
   ```
   
   You should see:
   ```
   ** Angular Live Development Server is listening on localhost:4200 **
   ✔ Compiled successfully.
   ```

   ✅ Frontend is now running at: `http://localhost:4200`

---

## 🎯 Testing the Application

### Step 1: Open the Application

1. Open your web browser
2. Go to: `http://localhost:4200`
3. You should see the AuraEcommerce homepage

### Step 2: Browse Products

- You should see 6 products on the homepage
- Try the search box to search for products
- Use the category filter dropdown
- Click on any product to view details

### Step 3: Test Authentication

1. Click "Login" in the navigation bar
2. Use the demo credentials:
   - **Email:** `demo@example.com`
   - **Password:** `password123`
3. Click "Login"
4. You should be redirected to the products page
5. Notice your email appears in the navbar

### Step 4: Test Shopping Cart

1. Click "Add to Cart" on any product
2. Click "Cart" in the navbar
3. Update quantities using +/- buttons
4. Remove items if needed
5. View the total amount

### Step 5: Test Checkout

1. With items in your cart, click "Checkout"
2. Fill in the form:
   - **Customer Name:** Your Name
   - **Address:** Your Address
   - **Mobile:** 10-digit number (e.g., 9876543210)
3. Click "Place Order"
4. You should see a success message
5. The order is saved in the database!

---

## 🔍 Verifying Database

### For Local MongoDB (using MongoDB Compass):

1. Open MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. You should see the `aura-ecommerce` database
4. Click on it to see collections:
   - `products` - 6 products
   - `users` - 1 demo user
   - `orders` - Any orders you placed

### For MongoDB Atlas:

1. Go to your Atlas dashboard
2. Click "Browse Collections"
3. Select `aura-ecommerce` database
4. View the collections and data

---

## 🛠️ Troubleshooting

### Backend Issues

**Problem: "Cannot connect to MongoDB"**
- **Solution:** 
  - For local: Make sure MongoDB service is running
  - For Atlas: Check your connection string and network access settings

**Problem: "Port 3000 is already in use"**
- **Solution:** 
  - Change PORT in `.env` file to 3001 or another port
  - Update `apiUrl` in `src/environments/environment.ts` accordingly

**Problem: "Module not found"**
- **Solution:** 
  ```bash
  cd backend
  rm -rf node_modules
  npm install
  ```

### Frontend Issues

**Problem: "Port 4200 is already in use"**
- **Solution:** 
  ```bash
  # Kill the process or use a different port
  ng serve --port 4201
  ```

**Problem: "Cannot connect to backend API"**
- **Solution:** 
  - Make sure backend is running on port 3000
  - Check `src/environments/environment.ts` has correct `apiUrl`

**Problem: "npm install fails"**
- **Solution:** 
  ```bash
  # Clear npm cache
  npm cache clean --force
  npm install
  ```

---

## 📝 Quick Reference Commands

### Backend Commands (from `backend` folder):
```bash
npm install          # Install dependencies
npm run seed         # Seed database with sample data
npm start            # Start server (production)
npm run dev          # Start server with auto-reload (development)
```

### Frontend Commands (from project root):
```bash
npm install          # Install dependencies
npm start            # Start development server
ng build             # Build for production
```

### MongoDB Commands:
```bash
mongosh              # Open MongoDB shell (local)
show dbs             # List all databases
use aura-ecommerce   # Switch to aura-ecommerce database
show collections     # Show all collections
db.products.find()   # View all products
db.users.find()      # View all users
db.orders.find()     # View all orders
```

---

## 🎓 API Testing (Optional)

You can test the API directly using tools like Postman or curl:

### Test Health Check:
```bash
curl http://localhost:3000/api/health
```

### Test Get Products:
```bash
curl http://localhost:3000/api/products
```

### Test Login:
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"demo@example.com\",\"password\":\"password123\"}"
```

---

## 🚀 Next Steps

1. ✅ Explore all features of the application
2. ✅ Try creating a new user account
3. ✅ Place multiple orders
4. ✅ Test search and filtering
5. ✅ Check the database to see stored data

---

## 📞 Support

If you encounter any issues:

1. Check the terminal/console for error messages
2. Verify all prerequisites are installed correctly
3. Ensure MongoDB is running
4. Check that both backend and frontend servers are running
5. Review the troubleshooting section above

---

## 🎉 Success Checklist

- [ ] MongoDB is installed and running
- [ ] Backend dependencies installed (`backend/node_modules` exists)
- [ ] Frontend dependencies installed (`node_modules` exists)
- [ ] `.env` file created in backend folder
- [ ] Database seeded successfully
- [ ] Backend server running on port 3000
- [ ] Frontend server running on port 4200
- [ ] Can access application at http://localhost:4200
- [ ] Can login with demo credentials
- [ ] Can add products to cart
- [ ] Can place orders successfully

---

**Congratulations! Your AuraEcommerce application is now fully set up and running! 🎊**
