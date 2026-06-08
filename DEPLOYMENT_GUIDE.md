# 🚀 AuraEcommerce Deployment Guide

## 📋 Table of Contents
1. [Push to GitHub](#push-to-github)
2. [Deploy Frontend (Vercel)](#deploy-frontend-vercel)
3. [Deploy Backend (Render)](#deploy-backend-render)
4. [Deploy Database (MongoDB Atlas)](#deploy-database-mongodb-atlas)
5. [Environment Variables](#environment-variables)

---

## 🔗 Push to GitHub

### Step 1: Initialize Git (if not already done)
```bash
cd c:\Users\ej190\Downloads\AuraEcommerce_Angular
git init
```

### Step 2: Add Remote Repository
```bash
git remote add origin https://github.com/bhaveshnanda/AuraEcommerce.git
```

### Step 3: Add All Files
```bash
git add .
```

### Step 4: Commit Changes
```bash
git commit -m "Initial commit: AuraEcommerce Full Stack Project"
```

### Step 5: Push to GitHub
```bash
git branch -M main
git push -u origin main
```

**If you get authentication error:**
```bash
# Use Personal Access Token (PAT)
# Go to GitHub → Settings → Developer settings → Personal access tokens → Generate new token
# Use the token as password when prompted
```

---

## 🌐 Deploy Frontend (Vercel) - FREE

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Go to Vercel**
   - Visit: https://vercel.com
   - Sign up/Login with GitHub

2. **Import Project**
   - Click "Add New" → "Project"
   - Select your GitHub repository: `bhaveshnanda/AuraEcommerce`

3. **Configure Build Settings**
   ```
   Framework Preset: Angular
   Root Directory: ./
   Build Command: npm run build
   Output Directory: dist/aura-ecommerce-angular/browser
   Install Command: npm install
   ```

4. **Environment Variables**
   - Add in Vercel Dashboard:
   ```
   API_URL=https://your-backend-url.onrender.com
   ```

5. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your frontend will be live at: `https://your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
cd c:\Users\ej190\Downloads\AuraEcommerce_Angular
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name: aura-ecommerce
# - Directory: ./
# - Override settings? Yes
# - Build Command: npm run build
# - Output Directory: dist/aura-ecommerce-angular/browser
```

---

## 🖥️ Deploy Backend (Render) - FREE

### Step 1: Prepare Backend

1. **Create `backend/.env.example`**
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   NODE_ENV=production
   ```

2. **Update `backend/server.js` for production**
   ```javascript
   // Add CORS configuration
   const cors = require('cors');
   app.use(cors({
     origin: ['https://your-frontend.vercel.app'],
     credentials: true
   }));
   ```

### Step 2: Deploy to Render

1. **Go to Render**
   - Visit: https://render.com
   - Sign up/Login with GitHub

2. **Create New Web Service**
   - Click "New" → "Web Service"
   - Connect your GitHub repository

3. **Configure Service**
   ```
   Name: aura-ecommerce-backend
   Region: Singapore (or closest to you)
   Branch: main
   Root Directory: backend
   Runtime: Node
   Build Command: npm install
   Start Command: node server.js
   Instance Type: Free
   ```

4. **Environment Variables**
   - Add in Render Dashboard:
   ```
   PORT=5000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/aura-ecommerce
   JWT_SECRET=your_super_secret_jwt_key_here
   NODE_ENV=production
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait 5-10 minutes
   - Your backend will be live at: `https://aura-ecommerce-backend.onrender.com`

---

## 🗄️ Deploy Database (MongoDB Atlas) - FREE

### Step 1: Create MongoDB Atlas Account

1. **Go to MongoDB Atlas**
   - Visit: https://www.mongodb.com/cloud/atlas
   - Sign up for free

2. **Create Cluster**
   - Choose "FREE" tier (M0)
   - Select region closest to you
   - Cluster name: `AuraEcommerce`

### Step 2: Configure Database

1. **Create Database User**
   - Go to "Database Access"
   - Add new user
   - Username: `auraadmin`
   - Password: Generate strong password
   - Role: `Read and write to any database`

2. **Whitelist IP Address**
   - Go to "Network Access"
   - Add IP Address
   - Select "Allow access from anywhere" (0.0.0.0/0)
   - For production, use specific IPs

3. **Get Connection String**
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy connection string:
   ```
   mongodb+srv://auraadmin:<password>@auraecommerce.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

4. **Update Connection String**
   - Replace `<password>` with your actual password
   - Add database name: `/aura-ecommerce`
   ```
   mongodb+srv://auraadmin:yourpassword@auraecommerce.xxxxx.mongodb.net/aura-ecommerce?retryWrites=true&w=majority
   ```

### Step 3: Seed Database

```bash
# Update backend/.env with MongoDB URI
MONGODB_URI=mongodb+srv://auraadmin:yourpassword@auraecommerce.xxxxx.mongodb.net/aura-ecommerce

# Run seed script
cd backend
node seed.js
```

---

## 🔐 Environment Variables

### Frontend (.env or Vercel Environment Variables)
```env
API_URL=https://aura-ecommerce-backend.onrender.com
```

### Backend (Render Environment Variables)
```env
PORT=5000
MONGODB_URI=mongodb+srv://auraadmin:password@cluster.mongodb.net/aura-ecommerce
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters
NODE_ENV=production
FRONTEND_URL=https://your-project.vercel.app
```

---

## 📝 Complete Deployment Checklist

### ✅ Pre-Deployment
- [x] Create `.gitignore` file
- [ ] Test application locally
- [ ] Update API URLs in frontend
- [ ] Configure CORS in backend
- [ ] Create environment variable examples

### ✅ GitHub
- [ ] Initialize Git repository
- [ ] Add remote origin
- [ ] Commit all changes
- [ ] Push to GitHub

### ✅ Database (MongoDB Atlas)
- [ ] Create free cluster
- [ ] Create database user
- [ ] Whitelist IP addresses
- [ ] Get connection string
- [ ] Seed database with products

### ✅ Backend (Render)
- [ ] Create web service
- [ ] Configure build settings
- [ ] Add environment variables
- [ ] Deploy backend
- [ ] Test API endpoints

### ✅ Frontend (Vercel)
- [ ] Import GitHub repository
- [ ] Configure build settings
- [ ] Add environment variables
- [ ] Deploy frontend
- [ ] Test application

### ✅ Post-Deployment
- [ ] Test login functionality
- [ ] Test product listing
- [ ] Test cart operations
- [ ] Test checkout process
- [ ] Verify all API calls work
- [ ] Check mobile responsiveness

---

## 🌍 Your Live URLs

After deployment, you'll have:

1. **Frontend (Vercel):** `https://aura-ecommerce.vercel.app`
2. **Backend (Render):** `https://aura-ecommerce-backend.onrender.com`
3. **Database (MongoDB Atlas):** Cloud-hosted

---

## 🐛 Troubleshooting

### Frontend Issues
```bash
# Build fails
- Check Node version (should be 18+)
- Clear cache: rm -rf node_modules package-lock.json
- Reinstall: npm install

# API calls fail
- Check API_URL in environment variables
- Verify CORS settings in backend
- Check browser console for errors
```

### Backend Issues
```bash
# Deployment fails
- Check package.json has all dependencies
- Verify start command: node server.js
- Check Render logs for errors

# Database connection fails
- Verify MongoDB URI is correct
- Check IP whitelist in MongoDB Atlas
- Ensure database user has correct permissions
```

### Database Issues
```bash
# Connection timeout
- Whitelist 0.0.0.0/0 in Network Access
- Check connection string format
- Verify username and password

# No data showing
- Run seed script: node seed.js
- Check database name in connection string
- Verify collections exist in Atlas dashboard
```

---

## 📧 Support

For issues or questions:
- Email: aurashineinfotech@gmail.com
- GitHub Issues: https://github.com/bhaveshnanda/AuraEcommerce/issues

---

## 🎉 Congratulations!

Your AuraEcommerce application is now live and accessible worldwide! 🚀

**Demo Credentials:**
- Email: `demo@example.com`
- Password: `demo123`

---

**Last Updated:** June 8, 2026
