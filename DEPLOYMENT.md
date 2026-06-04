# SharonOS Portfolio - Deployment Guide

## Pre-Deployment Checklist

- [ ] All features working locally
- [ ] No console errors
- [ ] Boot screen displays on first load
- [ ] All 7 apps open and close properly
- [ ] Terminal commands work (help, about, projects, skills, contact, open, admin)
- [ ] Contact form submits to backend
- [ ] Admin panel accessible with password
- [ ] Mobile layout responsive (< 768px)
- [ ] Projects load from backend API

## Frontend Deployment (Vercel)

### Setup

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Configure Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Select your repository
   - Framework: Vite
   - Root Directory: ./

3. **Set Environment Variables**
   - Project Settings → Environment Variables
   - Add `VITE_API_URL`: `https://sharon-os-api.railway.app` (update with your Railway URL)

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your portfolio is now live at `https://your-name.vercel.app`

## Backend Deployment (Railway)

### Prerequisites

- MongoDB Atlas account (free tier available)
- Railway account

### Setup

1. **MongoDB Atlas**
   - Create cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
   - Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/sharon-os`

2. **Push Backend to GitHub** (in separate branch if desired)
   ```bash
   cd backend
   git add .
   git commit -m "Backend ready for deployment"
   git push
   ```

3. **Deploy to Railway**
   - Go to [railway.app](https://railway.app)
   - Sign in with GitHub
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Specify root directory: `backend/`
   - Add `Procfile` if not auto-detected

4. **Configure Environment Variables in Railway**
   - Project Settings → Variables
   - Add these variables:
     - `MONGODB_URI`: `mongodb+srv://username:password@cluster.mongodb.net/sharon-os`
     - `JWT_SECRET`: Generate a strong random string (e.g., `openssl rand -base64 32`)
     - `PORT`: `3001` (or Railway's default)
     - `NODE_ENV`: `production`
     - `CORS_ORIGIN`: `https://your-portfolio.vercel.app` (your Vercel URL)

5. **Deploy**
   - Railway auto-deploys on push
   - You'll get a URL like `https://sharon-os-api.railway.app`

## Update Frontend Environment

Once Railway is deployed, update your Vercel environment variable:
- `VITE_API_URL`: Your Railway backend URL

## Post-Deployment Testing

1. **Health Check**
   ```bash
   curl https://your-api.railway.app/api/health
   # Should return: {"status":"ok","timestamp":"2025-05-15T..."}
   ```

2. **Test Each Section**
   - Boot screen displays
   - Desktop loads with icons
   - Open each app window
   - Terminal responds to commands
   - Contact form submits
   - Admin panel requires password
   - Mobile layout works on small screens

3. **API Integration**
   - Open browser DevTools
   - Network tab should show API calls to your Railway backend
   - No CORS errors
   - No 404 errors on API routes

## Troubleshooting

### CORS Errors
- Check `CORS_ORIGIN` matches your Vercel URL exactly
- Restart Railway deployment after updating env vars

### MongoDB Connection Fails
- Verify connection string format
- Add your IP to MongoDB Atlas IP whitelist
- Check credentials have proper MongoDB user permissions

### API Calls Return 404
- Verify backend routes are correct
- Check `VITE_API_URL` matches your Railway URL exactly
- Test with Postman: `GET https://your-api.railway.app/api/health`

### Build Fails on Railway
- Check Node version compatibility (use 18+)
- Ensure `npm run build` works locally first
- Check all TypeScript compiles without errors

## Performance Optimization

1. **Frontend (Vercel)**
   - Vite automatically optimizes bundle
   - Enable caching in vercel.json (already configured)
   - Images are optimized

2. **Backend (Railway)**
   - MongoDB indexes created on deploy
   - Use Railway's scaling if needed (paid tier)

## Monitoring

- **Vercel**: Analytics dashboard built-in
- **Railway**: View logs in Railway console
- **MongoDB**: Monitor storage in Atlas console

## Updates & Maintenance

To deploy updates:
1. Push code to GitHub
2. Vercel auto-deploys frontend
3. Railway auto-deploys backend
4. No manual steps needed

## Security Notes

- Never commit `.env` files
- Use strong JWT secret (32+ characters)
- MongoDB Atlas: Use strong password, IP whitelist
- Vercel: Enable 2FA on your account
- Railway: Use OAuth for connection
