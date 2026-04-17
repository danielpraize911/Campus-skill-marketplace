# Admin Dashboard - Blank Screen Fix Guide

## Problem
Admin dashboard showing blank with no jobs or user registrations.

## Root Causes Identified

1. **Token Storage Mismatch**: AdminLogin was storing token as `adminToken` but the API helper reads from `token`
2. **Missing Admin User**: Database seeder didn't create an admin user
3. **No Error Handling**: Dashboard pages didn't show errors when API calls failed
4. **Incorrect API Response Parsing**: Pages expected `response.data.users` but backend returns `response.data`

## Fixes Applied

### ✅ 1. Fixed Token Storage (AdminLogin.jsx)
**Before:**
```javascript
localStorage.setItem("adminToken", response.token);
```

**After:**
```javascript
localStorage.setItem("token", response.token);
```

### ✅ 2. Added Admin User to Seeder (seeder.js)
Added admin user creation:
- **Email:** admin@csm.com
- **Password:** admin123
- **Role:** admin

### ✅ 3. Enhanced Error Handling (AdminDashboard.jsx & AdminUsers.jsx)
- Added loading states with spinners
- Added error messages with retry buttons
- Fixed API response parsing to handle both `response.data` and `response.data.users`

### ✅ 4. Fixed Data Display
- Removed hardcoded "1,284 active accounts" text
- Now shows real user count from database

## How to Test the Fix

### Step 1: Start the Backend Server
```bash
cd CSM-Backend
npm start
```
The server should start on port 5000.

### Step 2: Seed the Database
```bash
cd CSM-Backend
node seeder.js
```

This will create:
- 1 Admin user (admin@csm.com / admin123)
- 3 Student users
- 2 Client users
- 3 Jobs
- 3 Messages
- 2 Transactions
- 2 Reviews

### Step 3: Start the Frontend
```bash
cd CSM
npm run dev
```

The app should start on http://localhost:5173

### Step 4: Login as Admin
1. Navigate to: http://localhost:5173/admin-login
2. Enter credentials:
   - **Email:** admin@csm.com
   - **Password:** admin123
3. Click "Sign In"

### Step 5: Verify Dashboard
You should now see:
- **Total Users:** 6 (1 admin + 3 students + 2 clients)
- **Active Jobs:** 3
- **Total Transactions:** ₦4,300 (₦2,500 + ₦1,800)
- Recent job postings
- New user registrations

## Troubleshooting

### Issue: "Failed to load dashboard data" error appears

**Possible Causes:**
1. Backend server is not running
2. You're not logged in as admin
3. Database is empty (needs seeding)

**Solutions:**
1. Check if backend is running: http://localhost:5000/api/health
2. Re-login at /admin-login
3. Run the seeder: `node seeder.js`

### Issue: Can't login as admin

**Check:**
1. Did you run the seeder? (`node seeder.js`)
2. Is the backend running?
3. Check browser console for errors (F12)

### Issue: Still seeing blank screen after login

**Check:**
1. Open browser DevTools (F12)
2. Go to Console tab - look for API errors
3. Go to Network tab - check if `/api/users` request is failing
4. Verify token exists in localStorage:
   - Open DevTools → Application → Local Storage
   - Check if `token` key exists

### Issue: Backend connection error

**Check .env file in CSM folder:**
```env
VITE_API_URL=http://localhost:5000/api
```

If your backend is on a different IP, update accordingly.

## API Endpoints Used by Admin Dashboard

| Endpoint | Method | Auth Required | Purpose |
|----------|--------|---------------|---------|
| `/api/users` | GET | Admin only | Get all users |
| `/api/jobs` | GET | Public | Get all jobs |
| `/api/transactions` | GET | Authenticated | Get all transactions |

## Testing Admin Authentication

You can test if admin authentication works using these curl commands:

```bash
# 1. Login as admin
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@csm.com","password":"admin123"}'

# Copy the token from response, then:

# 2. Get all users (should work with admin token)
curl -X GET http://localhost:5000/api/users \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# 3. Get all jobs (public endpoint)
curl -X GET http://localhost:5000/api/jobs
```

## Important Notes

1. **Admin routes require authentication**: The `/api/users` endpoint is protected and requires admin role
2. **Token must be in localStorage as "token"**: Not "adminToken"
3. **Backend must be running**: Frontend needs backend API to fetch data
4. **Database must have data**: Run seeder to populate test data

## Next Steps

After confirming admin dashboard works:
1. Test user management at `/admin-users`
2. Check individual user details
3. Verify reports page
4. Test admin settings

## Files Modified

1. `CSM/src/pages/AdminLogin.jsx` - Fixed token storage
2. `CSM/src/pages/AdminDashboard.jsx` - Added error handling & loading states
3. `CSM/src/pages/AdminUsers.jsx` - Added error handling & loading states
4. `CSM-Backend/seeder.js` - Added admin user creation

---

**Need Help?**
- Check browser console (F12) for errors
- Check backend terminal for server logs
- Verify MongoDB is running
- Ensure all dependencies are installed (`npm install` in both folders)
