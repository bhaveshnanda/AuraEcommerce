# 🚀 Deploy Frontend to Vercel - Step by Step Guide

## 📋 Prerequisites
- ✅ Backend deployed on Render
- ✅ Backend URL copied (e.g., `https://aura-ecommerce-backend-xxxx.onrender.com`)
- ✅ Code pushed to GitHub

---

## 🌐 STEP 1: Update Frontend Configuration

### 1.1 Update API URL in Environment Service

**File:** `src/app/services/auth.service.ts` and other services

Find this line:
```typescript
private apiUrl = 'http://localhost:5000/api';
```

Change to:
```typescript
private apiUrl = 'https://your-backend-url.onrender.com/api';
```

**Replace `your-backend-url` with your actual Render URL!**

### 1.2 Update All Service Files

Update API URL in these files:
- `src/app/services/auth.service.ts`
- `src/app/services/product.service.ts`
- `src/app/services/cart.service.ts`
- `src/app/services/order.service.ts`

**OR** Create environment file (recommended):

**File:** `src/environments/environment.prod.ts`
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-backend-url.onrender.com/api'
};
```

**File:** `src/environments/environment.ts`
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000/api'
};
```

Then update services to use:
```typescript
import { environment } from '../../environments/environment';

private apiUrl = environment.apiUrl;
```

### 1.3 Commit and Push Changes

```bash
git add .
git commit -m "Update API URL for production"
git push origin main
```

---

## 🚀 STEP 2: Deploy to Vercel

### 2.1 Create Vercel Account

1. Go to https://vercel.com
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"**
4. Authorize Vercel to access your GitHub

### 2.2 Import Project

1. Click **"Add New..."** (top right)
2. Select **"Project"**
3. Click **"Import Git Repository"**
4. Find your repository: **`bhaveshnanda/AuraEcommerce`**
5. Click **"Import"**

### 2.3 Configure Project

**Framework Preset:**
- Vercel should auto-detect: **Angular**
- If not, select **"Angular"** from dropdown

**Root Directory:**
- Leave as: `./` (root)

**Build Settings:**
- **Build Command:** `npm run build` (auto-filled)
- **Output Directory:** `dist/aura-ecommerce-angular/browser` (auto-filled)
- **Install Command:** `npm install` (auto-filled)

**Environment Variables:**
- Click **"Add"** if you want to add any
- For now, skip (we hardcoded API URL)

### 2.4 Deploy!

1. Click **"Deploy"** button
2. Wait 2-5 minutes
3. Watch the build logs:
   ```
   ▲ Vercel CLI 32.0.0
   🔍 Inspect: https://vercel.com/...
   ✅ Production: https://aura-ecommerce-xxxx.vercel.app
   ```

### 2.5 Get Your Frontend URL

After deployment completes:
```
✅ Deployment Complete!
https://aura-ecommerce-xxxx.vercel.app
```

**Copy this URL!**

---

## 🔧 STEP 3: Update Backend CORS

### 3.1 Add Frontend URL to Backend

**File:** `backend/server.js`

Update CORS configuration:
```javascript
app.use(cors({
  origin: [
    'http://localhost:4200',
    'https://aura-ecommerce-xxxx.vercel.app'  // Add your Vercel URL
  ],
  credentials: true
}));
```

### 3.2 Push Backend Changes

```bash
cd backend
git add server.js
git commit -m "Add Vercel URL to CORS"
git push origin main
```

Render will auto-deploy (wait 2-3 minutes)

---

## ✅ STEP 4: Test Your Application

### 4.1 Open Your Frontend

Go to: `https://aura-ecommerce-xxxx.vercel.app`

### 4.2 Test Features

1. **Homepage loads** ✓
2. **Login works** ✓
   - Email: `demo@example.com`
   - Password: `demo123`
3. **Products load** ✓
4. **Add to cart works** ✓
5. **Checkout works** ✓

### 4.3 Check Browser Console

Press `F12` → Console tab
- No CORS errors ✓
- No API errors ✓

---

## 🐛 Troubleshooting

### Issue: Build Failed

**Error:** `Cannot find module '@angular/...'`

**Solution:**
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install

# Push changes
git add package-lock.json
git commit -m "Update dependencies"
git push origin main
```

### Issue: CORS Error

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
1. Add your Vercel URL to backend CORS
2. Update `backend/server.js`:
   ```javascript
   app.use(cors({
     origin: ['https://your-frontend.vercel.app'],
     credentials: true
   }));
   ```
3. Push and wait for Render to redeploy

### Issue: API Calls Fail

**Error:** `Failed to fetch` or `404 Not Found`

**Solution:**
1. Check API URL in services is correct
2. Verify backend is running: `https://your-backend.onrender.com/api/health`
3. Check browser console for exact error

### Issue: Page Not Found (404)

**Solution:**
Vercel needs routing configuration for Angular.

**Create:** `vercel.json` in root:
```json
{
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

Push changes:
```bash
git add vercel.json
git commit -m "Add Vercel routing config"
git push origin main
```

---

## 📝 Vercel Configuration Summary

| Setting | Value |
|---------|-------|
| **Framework** | Angular |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist/aura-ecommerce-angular/browser` |
| **Install Command** | `npm install` |
| **Node Version** | 18.x (auto) |

---

## 🎉 Success Checklist

- [ ] Backend URL updated in frontend services
- [ ] Changes committed and pushed to GitHub
- [ ] Vercel account created
- [ ] Project imported from GitHub
- [ ] Build settings configured
- [ ] Deployment successful
- [ ] Frontend URL copied
- [ ] Backend CORS updated with frontend URL
- [ ] Homepage loads correctly
- [ ] Login works
- [ ] Products load
- [ ] Cart functionality works
- [ ] No console errors

---

## 🌍 Your Live Application

**Frontend (Vercel):** `https://aura-ecommerce-xxxx.vercel.app`
**Backend (Render):** `https://aura-ecommerce-backend-xxxx.onrender.com`
**Database (MongoDB Atlas):** Cloud-hosted

---

## 🔄 Automatic Deployments

Vercel automatically deploys when you push to GitHub:

1. Make changes locally
2. Commit: `git commit -m "Update feature"`
3. Push: `git push origin main`
4. Vercel auto-deploys (2-3 minutes)
5. Check: `https://your-app.vercel.app`

---

## 📊 Vercel Dashboard Features

### Deployments
- View all deployments
- Rollback to previous versions
- Preview deployments for branches

### Analytics
- Page views
- Performance metrics
- User locations

### Settings
- Environment variables
- Custom domains
- Build settings

---

## 🎯 Custom Domain (Optional)

### Add Your Own Domain

1. Go to Vercel Dashboard
2. Select your project
3. Click **"Settings"** → **"Domains"**
4. Add your domain (e.g., `auraecommerce.com`)
5. Update DNS records as instructed
6. Wait for SSL certificate (automatic)

---

## 📧 Your Application is Live!

**🎉 Congratulations! Your full-stack application is now deployed!**

**Share your links:**
- Frontend: `https://aura-ecommerce-xxxx.vercel.app`
- Backend API: `https://aura-ecommerce-backend-xxxx.onrender.com/api`

**Demo Credentials:**
- Email: `demo@example.com`
- Password: `demo123`

---

## 📧 Submit Your Project

Email to: **aurashineinfotech@gmail.com**

**Subject:** AuraEcommerce Project Submission - [Your Name]

**Body:**
```
Hello,

I have successfully deployed the AuraEcommerce project.

Frontend URL: https://aura-ecommerce-xxxx.vercel.app
Backend URL: https://aura-ecommerce-backend-xxxx.onrender.com
GitHub Repository: https://github.com/bhaveshnanda/AuraEcommerce

Demo Credentials:
Email: demo@example.com
Password: demo123

Thank you!

Best regards,
[Your Name]
```

---

## 🔜 Next Steps

1. ✅ Frontend deployed on Vercel
2. ✅ Backend deployed on Render
3. ✅ Database on MongoDB Atlas
4. ⏭️ Test all features
5. ⏭️ Submit project
6. ⏭️ Celebrate! 🎉

---

**Need Help?**
- Vercel Docs: https://vercel.com/docs
- Email: aurashineinfotech@gmail.com

**Congratulations! Your application is live! 🚀**
