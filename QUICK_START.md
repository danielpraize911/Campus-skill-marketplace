# Quick Start Guide - Admin Dashboard

## 🚀 Quick Fix Steps

Run these commands in order to fix the blank admin dashboard:

### Step 1: Start Backend Server
```powershell
cd "C:\Users\HP\Desktop\MY PROJECT\CSM-Backend"
npm start
```

Wait for: `CSM Backend Server Running` message

### Step 2: Seed Database (Creates Admin User + Test Data)
```powershell
cd "C:\Users\HP\Desktop\MY PROJECT\CSM-Backend"
node seeder.js
```

Wait for: `Database seeded successfully!` message

**This creates:**
- ✅ Admin user: `admin@csm.com` / `admin123`
- ✅ 3 Students with profiles
- ✅ 2 Clients with companies
- ✅ 3 Active Jobs
- ✅ 2 Transactions (₦4,300 total)
- ✅ Messages and Reviews

### Step 3: Start Frontend
```powershell
cd "C:\Users\HP\Desktop\MY PROJECT\CSM"
npm run dev
```

Wait for: `Local: http://localhost:5173/` message

### Step 4: Login as Admin
1. Open browser: http://localhost:5173/admin-login
2. Enter:
   - Email: `admin@csm.com`
   - Password: `admin123`
3. Click "Sign In"

### Step 5: Verify Dashboard
You should now see:
- **Total Users:** 6
- **Active Jobs:** 3
- **Reported Users:** 0
- **Total Transactions:** ₦4,300
- Recent job postings list
- New registrations table

---

## ⚠️ Common Issues

### "Failed to load dashboard data"
**Fix:** Make sure backend is running and you ran the seeder

### Can't login
**Fix:** Run `node seeder.js` to create admin user

### Blank page after login
**Fix:** 
1. Press F12 to open DevTools
2. Check Console for errors
3. Verify `.env` has: `VITE_API_URL=http://localhost:5000/api`

### Network Error
**Fix:** Check if MongoDB is running

---

## 📊 Test Data Summary

After seeding, you'll have:

### Users (6 total)
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@csm.com | admin123 |
| Student | alex@example.com | password123 |
| Student | emily@example.com | password123 |
| Student | john@example.com | password123 |
| Client | sarah@company.com | password123 |
| Client | michael@business.com | password123 |

### Jobs (3 total)
1. Build React Web Application - ₦2,500
2. UI/UX Design for Mobile App - ₦1,800
3. Blog Post Writing (5 Articles) - ₦500

---

## 🔍 Verify Everything Works

### 1. Check Backend Health
Open: http://localhost:5000/api/health

Should show: `{"status":"Server is running",...}`

### 2. Test Admin Login API
```powershell
curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@csm.com\",\"password\":\"admin123\"}"
```

Should return a token.

### 3. Check Admin Users Page
Navigate to: http://localhost:5173/admin-users

Should show 6 users in a list.

---

## 🛠️ What Was Fixed

1. ✅ Token storage mismatch (adminToken → token)
2. ✅ Missing admin user in database
3. ✅ Added error handling & loading states
4. ✅ Fixed API response parsing
5. ✅ Removed hardcoded data
6. ✅ Updated .env to use localhost

---

## 📝 Need More Help?

See full documentation: [ADMIN_FIX_GUIDE.md](./ADMIN_FIX_GUIDE.md)

### Debug Checklist
- [ ] MongoDB is running
- [ ] Backend server started successfully
- [ ] Database seeded (ran `node seeder.js`)
- [ ] Frontend dev server running
- [ ] Browser console shows no errors (F12)
- [ ] Token exists in localStorage (DevTools → Application → Local Storage)
- [ ] .env file has correct API URL

---

**After completing all steps, your admin dashboard should display real data from the database!** 🎉
