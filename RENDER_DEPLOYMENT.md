# 🚀 Deploy Backend to Render - Step by Step Guide

## 📋 Prerequisites
- GitHub account
- MongoDB Atlas account (free tier)
- Your code pushed to GitHub repository

---

## 🗄️ STEP 1: Set Up MongoDB Atlas (Database)

### 1.1 Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Try Free" or "Sign Up"
3. Sign up with Google/GitHub or email
4. Complete registration

### 1.2 Create Free Cluster
1. After login, click "Build a Database"
2. Choose **"M0 FREE"** tier
3. Select **Cloud Provider**: AWS
4. Select **Region**: Choose closest to you (e.g., Mumbai, Singapore)
5. Cluster Name: `AuraEcommerce` (or keep default)
6. Click **"Create"** (wait 3-5 minutes)

### 1.3 Create Database User
1. Click **"Database Access"** (left sidebar)
2. Click **"Add New Database User"**
3. Authentication Method: **Password**
4. Username: `auraadmin`
5. Password: Click **"Autogenerate Secure Password"** (COPY THIS!)
6. Database User Privileges: **"Read and write to any database"**
7. Click **"Add User"**

**⚠️ IMPORTANT: Save your password somewhere safe!**

### 1.4 Whitelist IP Address
1. Click **"Network Access"** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (0.0.0.0/0)
4. Click **"Confirm"**

### 1.5 Get Connection String
1. Click **"Database"** (left sidebar)
2. Click **"Connect"** button on your cluster
3. Choose **"Connect your application"**
4. Driver: **Node.js**, Version: **5.5 or later**
5. Copy the connection string:
   ```
   mongodb+srv://auraadmin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<password>` with your actual password
7. Add database name `/aura-ecommerce` before the `?`:
   ```
   mongodb+srv://auraadmin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/aura-ecommerce?retryWrites=true&w=majority
   ```

**✅ Save this connection string - you'll need it for Render!**

---

## 🖥️ STEP 2: Deploy Backend to Render

### 2.1 Create Render Account
1. Go to https://render.com
2. Click **"Get Started"**
3. Sign up with **GitHub** (recommended)
4. Authorize Render to access your GitHub

### 2.2 Create New Web Service
1. Click **"New +"** (top right)
2. Select **"Web Service"**
3. Click **"Connect account"** if not connected
4. Find your repository: **`bhaveshnanda/AuraEcommerce`**
5. Click **"Connect"**

### 2.3 Configure Web Service

Fill in the following details:

**Basic Settings:**
- **Name**: `aura-ecommerce-backend` (or any name you like)
- **Region**: Singapore (or closest to you)
- **Branch**: `main`
- **Root Directory**: `backend`
- **Runtime**: `Node`

**Build & Deploy:**
- **Build Command**: `npm install`
- **Start Command**: `node server.js`

**Instance Type:**
- Select **"Free"** (0$/month)

### 2.4 Add Environment Variables

Scroll down to **"Environment Variables"** section:

Click **"Add Environment Variable"** and add these **4 variables**:

1. **PORT**
   - Key: `PORT`
   - Value: `5000`

2. **MONGODB_URI**
   - Key: `MONGODB_URI`
   - Value: `mongodb+srv://auraadmin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/aura-ecommerce?retryWrites=true&w=majority`
   - (Use the connection string from Step 1.5)

3. **JWT_SECRET**
   - Key: `JWT_SECRET`
   - Value: `aura_ecommerce_super_secret_jwt_key_2026_production`
   - (Or generate your own 32+ character secret)

4. **NODE_ENV**
   - Key: `NODE_ENV`
   - Value: `production`

### 2.5 Deploy!
1. Click **"Create Web Service"** (bottom of page)
2. Wait 5-10 minutes for deployment
3. Watch the logs - you'll see:
   ```
   ==> Building...
   ==> Installing dependencies...
   ==> Starting server...
   ==> Server is running on port 5000
   ==> MongoDB connected successfully
   ==> Your service is live at https://aura-ecommerce-backend.onrender.com
   ```

### 2.6 Get Your Backend URL
1. After deployment completes, you'll see:
   ```
   Your service is live at https://aura-ecommerce-backend-xxxx.onrender.com
   ```
2. **Copy this URL** - you'll need it for frontend!

---

## ✅ STEP 3: Test Your Backend

### 3.1 Test Health Endpoint
1. Open browser
2. Go to: `https://your-backend-url.onrender.com/api/health`
3. You should see:
   ```json
   {
     "status": "OK",
     "message": "AuraEcommerce API is running"
   }
   ```

### 3.2 Test Products Endpoint
1. Go to: `https://your-backend-url.onrender.com/api/products`
2. You should see array of products (if database is seeded)

### 3.3 If No Products Show
You need to seed the database:

**Option 1: Seed Locally**
```bash
# Update backend/.env with your MongoDB URI
MONGODB_URI=mongodb+srv://auraadmin:password@cluster0.xxxxx.mongodb.net/aura-ecommerce

# Run seed script
cd backend
node seed.js
```

**Option 2: Seed via Render Shell**
1. In Render dashboard, go to your service
2. Click **"Shell"** tab
3. Run: `node seed.js`

---

## 🔧 STEP 4: Update Frontend to Use Backend

### 4.1 Update Environment File
Create `src/environments/environment.prod.ts`:
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-backend-url.onrender.com/api'
};
```

### 4.2 Update CORS in Backend (if needed)
If you get CORS errors, update `backend/server.js`:
```javascript
app.use(cors({
  origin: ['https://your-frontend.vercel.app', 'http://localhost:4200'],
  credentials: true
}));
```

Then redeploy backend (Render auto-deploys on git push)

---

## 📝 Environment Variables Summary

| Variable | Value | Where to Get |
|----------|-------|--------------|
| `PORT` | `5000` | Default |
| `MONGODB_URI` | `mongodb+srv://...` | MongoDB Atlas → Connect |
| `JWT_SECRET` | `your_secret_key` | Generate 32+ chars |
| `NODE_ENV` | `production` | Default |
| `FRONTEND_URL` | `https://your-frontend.vercel.app` | After Vercel deployment |

---

## 🐛 Troubleshooting

### Issue: Deployment Failed
**Solution:**
- Check Render logs for errors
- Verify `package.json` exists in `backend/` folder
- Ensure `node server.js` is correct start command

### Issue: MongoDB Connection Error
**Solution:**
- Verify MongoDB URI is correct
- Check password has no special characters (or URL encode them)
- Ensure IP whitelist includes 0.0.0.0/0
- Verify database user has correct permissions

### Issue: Service Sleeps After 15 Minutes
**Solution:**
- This is normal for free tier
- First request after sleep takes 30-60 seconds
- Consider upgrading to paid tier ($7/month) for always-on

### Issue: CORS Errors
**Solution:**
- Add frontend URL to CORS whitelist in `server.js`
- Redeploy backend
- Clear browser cache

---

## 🎉 Success Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Database user created with password saved
- [ ] IP address whitelisted (0.0.0.0/0)
- [ ] Connection string copied
- [ ] Render account created
- [ ] Web service created and configured
- [ ] All 4 environment variables added
- [ ] Backend deployed successfully
- [ ] Health endpoint returns OK
- [ ] Products endpoint returns data
- [ ] Backend URL copied for frontend

---

## 📧 Your Backend is Live!

**Backend URL:** `https://aura-ecommerce-backend-xxxx.onrender.com`

**Test Endpoints:**
- Health: `/api/health`
- Products: `/api/products`
- Login: `/api/auth/login` (POST)
- Register: `/api/auth/register` (POST)

---

## 🔜 Next Steps

1. ✅ Backend deployed on Render
2. ⏭️ Deploy Frontend on Vercel (see DEPLOYMENT_GUIDE.md)
3. ⏭️ Update frontend with backend URL
4. ⏭️ Test complete application
5. ⏭️ Submit project

---

**Need Help?**
- Render Docs: https://render.com/docs
- MongoDB Docs: https://docs.mongodb.com/
- Email: aurashineinfotech@gmail.com

**Congratulations! Your backend is now live! 🚀**
