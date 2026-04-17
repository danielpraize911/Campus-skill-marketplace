# CSM Architecture - What's Missing

**How to read this document**: Each box shows a component/system, with ✅ for done and ❌ for missing.

---

## 🏗️ Application Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                     CSM REACT APPLICATION                           │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │ FRONTEND LAYER (Current State)                               │   │
│  ├──────────────────────────────────────────────────────────────┤   │
│  │                                                              │   │
│  │  ✅ React 19.2 + React Router 7.13                          │   │
│  │  ✅ Tailwind CSS 4.2 (styling complete)                     │   │
│  │  ✅ 54 Pages (UI ~70-75% complete)                          │   │
│  │  ✅ ProfileContext (limited state management)               │   │
│  │  ❌ AuthContext (CRITICAL - missing)                        │   │
│  │  ❌ Global error boundaries                                 │   │
│  │  ❌ Loading state management (global)                       │   │
│  │                                                              │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                              │                                       │
│                              │ fetch/axios API calls                │
│                              │ to backend                           │
│                              ▼                                       │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │ API SERVICE LAYER (MISSING)                                  │   │
│  ├──────────────────────────────────────────────────────────────┤   │
│  │                                                              │   │
│  │  ❌ Authentication service                                   │   │
│  │  ❌ API client wrapper (fetch/axios)                        │   │
│  │  ❌ Error handling middleware                               │   │
│  │  ❌ Request/response interceptors                           │   │
│  │  ❌ Token refresh logic                                     │   │
│  │  ❌ Retry mechanisms                                        │   │
│  │                                                              │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                              │                                       │
│                              │ HTTP requests                         │
│                              │ (REST API)                           │
│                              ▼                                       │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │ BACKEND API (NOT BUILT)                                      │   │
│  ├──────────────────────────────────────────────────────────────┤   │
│  │                                                              │   │
│  │  ❌ Node.js / Express / Django server                       │   │
│  │  ❌ Authentication endpoints                                │   │
│  │  ❌ User management endpoints                               │   │
│  │  ❌ Job/service endpoints                                   │   │
│  │  ❌ Message endpoints                                       │   │
│  │  ❌ Payment endpoints                                       │   │
│  │  ❌ File upload endpoints                                   │   │
│  │  ❌ Search/filter endpoints                                 │   │
│  │                                                              │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                              │                                       │
│                              │ Database queries                      │
│                              ▼                                       │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │ DATABASE (NOT CREATED)                                       │   │
│  ├──────────────────────────────────────────────────────────────┤   │
│  │                                                              │   │
│  │  ❌ MongoDB / PostgreSQL / MySQL                            │   │
│  │  ❌ Schema design                                           │   │
│  │  ❌ Data migrations & seeders                               │   │
│  │  ❌ Indexes & optimization                                  │   │
│  │  ❌ Backup & recovery strategy                              │   │
│  │                                                              │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🔐 Authentication Flow - Current vs. Required

### CURRENT (Broken) ❌

```
User clicks Login
         │
         ▼
Form submitted → Mock delay 1.2s → Redirect to dashboard ❌
                                   (No session!)
                                   (Anyone can access any page!)
```

### REQUIRED (Secure) ✅

```
User clicks Login
         │
         ▼
Validate form inputs ✅
         │
         ▼
POST /auth/login → Backend ❌ (Missing)
  {email, password}
         │
         ▼
Backend validates credentials ❌ (Missing)
         │
         ├─ Success: Generate JWT token ❌ (Missing)
         │           Store in localStorage/sessionStorage
         │           Return user data
         │
         └─ Failure: Return 401 Unauthorized
                     Show error message
         │
         ▼
Frontend stores token ❌ (Missing)
         │
         ▼
AuthContext updated ❌ (Missing)
         │
         ▼
Redirect to dashboard ✅ (Already works)
Subsequent requests include token in headers ❌ (Missing)
```

---

## 📊 State Management - What's Missing

### CURRENT (Incomplete)

```
┌─────────────────────────────────────────┐
│ App State Management (Current)          │
├─────────────────────────────────────────┤
│                                         │
│ ✅ ProfileContext                       │
│    ├─ fullName                          │
│    ├─ department                        │
│    ├─ skills[]                          │
│    ├─ avatar                            │
│    └─ (Saved to localStorage)           │
│                                         │
│ ⚠️  Local useState (each page)          │
│    ├─ Form inputs                       │
│    ├─ Modal open/close                  │
│    ├─ Messages[]                        │
│    └─ Orders[]                          │
│                                         │
│ ❌ Auth State (CRITICAL MISSING!)      │
│    ├─ isLoggedIn                        │
│    ├─ currentUser                       │
│    ├─ userRole                          │
│    └─ token                             │
│                                         │
│ ❌ Global Loading State                 │
│    ├─ isLoading                         │
│    └─ loadingMessage                    │
│                                         │
│ ❌ Global Error State                   │
│    ├─ error                             │
│    └─ errorMessage                      │
│                                         │
└─────────────────────────────────────────┘
```

### REQUIRED (Complete)

```
┌──────────────────────────────────────────────────────────────┐
│ App State Management (Required)                              │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ ✅ ProfileContext (keep current)                            │
│                                                              │
│ ❌ AuthContext (BUILD THIS FIRST!)                          │
│    ├─ isLoggedIn: boolean                                   │
│    ├─ currentUser: {id, name, email, role}                  │
│    ├─ token: string (JWT)                                   │
│    ├─ login(email, password): Promise                       │
│    ├─ logout(): void                                        │
│    └─ refreshToken(): Promise                               │
│                                                              │
│ ❌ JobContext (for shared job data)                         │
│    ├─ jobs[]: {id, title, client, etc}                      │
│    ├─ selectedJob: {details}                                │
│    └─ fetchJobs(): Promise                                  │
│                                                              │
│ ❌ NotificationContext (real-time)                          │
│    ├─ notifications[]: {id, type, message}                  │
│    ├─ unreadCount: number                                   │
│    └─ markAsRead(id): void                                  │
│                                                              │
│ ❌ UIContext (global UI state)                              │
│    ├─ loading: boolean                                      │
│    ├─ error: {message, type}                                │
│    ├─ toast: {message, type, duration}                      │
│    ├─ showToast(): void                                     │
│    └─ closeToast(): void                                    │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 🔌 API Endpoints - What Needs to Be Built

### Priority 1: Authentication (Critical)

```
🔴 MISSING ENDPOINTS

POST   /api/auth/register
       Input: {email, password, role, name}
       Output: {token, user}

POST   /api/auth/login
       Input: {email, password}
       Output: {token, user, role}

POST   /api/auth/logout

GET    /api/auth/me
       Returns: {user}

POST   /api/auth/refresh
       input: {refresh_token}
       Output: {token}
```

### Priority 2: Core Data (Important)

```
🔴 MISSING ENDPOINTS

STUDENTS:
GET    /api/students                    (search, filter)
GET    /api/students/:id
PUT    /api/students/:id
POST   /api/students/:id/upload-avatar
GET    /api/students/:id/jobs
POST   /api/students/:id/jobs           (post new job)

CLIENTS:
GET    /api/clients
GET    /api/clients/:id
PUT    /api/clients/:id

JOBS:
GET    /api/jobs                        (list all)
GET    /api/jobs/:id
POST   /api/jobs                        (create)
PUT    /api/jobs/:id
DELETE /api/jobs/:id

ORDERS:
POST   /api/orders                      (create)
GET    /api/orders                      (my orders)
GET    /api/orders/:id
PUT    /api/orders/:id/status
DELETE /api/orders/:id                  (cancel)

MESSAGES:
GET    /api/conversations
GET    /api/conversations/:id/messages
POST   /api/messages
PUT    /api/messages/:id/read
DELETE /api/messages/:id
```

### Priority 3: Advanced Features

```
🔴 MISSING ENDPOINTS

PAYMENTS:
POST   /api/payments/init               (create payment)
PUT    /api/payments/:id/confirm        (confirm)
GET    /api/payments                    (history)
GET    /api/payments/:id

NOTIFICATIONS:
GET    /api/notifications
PUT    /api/notifications/:id/read
DELETE /api/notifications/:id

SEARCH:
GET    /api/search/students?query=X&filter=Y&sort=Z
GET    /api/search/jobs?query=X

REVIEWS:
POST   /api/reviews
GET    /api/reviews/:id
PUT    /api/reviews/:id

FILE UPLOADS:
POST   /api/upload/avatar
POST   /api/upload/portfolio
POST   /api/upload/document
```

---

## 🎯 Critical Path to MVP

### Week 1: Foundation

```
Day 1-2: Build AuthContext + PrivateRoute
         ├─ File: src/context/AuthContext.jsx (100 lines)
         ├─ File: src/components/PrivateRoute.jsx (50 lines)
         └─ File: src/hooks/useAuth.js (20 lines)

Day 2-3: Setup API service layer
         ├─ File: src/services/api.js (200 lines)
         ├─ File: src/services/authService.js (150 lines)
         └─ Configure axios with interceptors

Day 4-5: Update App.jsx routing
         ├─ Wrap protected routes with PrivateRoute
         ├─ Add logout functionality
         └─ Test login/logout flow

Day 5-6: Backend sprint 1
         ├─ Setup Node/Express server
         ├─ Create auth endpoints
         ├─ Implement JWT
         └─ Setup database schema
```

### Week 2: Core Features

```
Day 1-2: Connect login to backend
         ├─ Update Login.jsx to call API
         ├─ Store token in localStorage
         ├─ Update AuthContext on success
         └─ Test with real backend

Day 2-3: Build job posting backend
         ├─ Create job API endpoints
         ├─ Update StudentPostJob.jsx
         └─ Test job creation

Day 3-4: Build search backend
         ├─ Create search API endpoints
         ├─ Update ClientSearch.jsx
         └─ Test searching students

Day 4-5: Implement real messages
         ├─ Create message API
         ├─ Setup WebSocket (or polling)
         └─ Update messaging components

Day 5-6: Payment integration (stage 1)
         ├─ Create order API
         ├─ Integrate Stripe (test keys)
         └─ Update payment flow
```

---

## 📦 Tech Stack Recommendations

### Frontend (Current ✅)

```
✅ React 19.2
✅ React Router 7.13
✅ Tailwind CSS 4.2
✅ Vite (build tool)
```

### Frontend (To Add ❌)

```
❌ axios or fetch API wrapper
❌ React Query (or SWR) - for data fetching
❌ Context API - for state (already using)
❌ Error boundaries
❌ Toast notifications library
```

### Backend (Not Started ❌)

```
❌ Node.js + Express (recommended)
   OR
❌ Python + Django/FastAPI
   OR
❌ Firebase (simplest for MVP)

Database:
❌ MongoDB (recommended for flexibility)
   OR
❌ PostgreSQL (if structured)

Auth:
❌ Firebase Auth (simplest)
   OR
❌ JWT with Express middleware

Payments:
❌ Stripe (recommended)
   OR
❌ PayPal

File Storage:
❌ AWS S3 or Firebase Storage
```

---

## ⚠️ Security Issues - To Fix Immediately

### Issue 1: No Route Protection

```javascript
// Current (VULNERABLE) ❌
<Route path="/student-dashboard" element={<StudentDashboard />} />

// Required (SECURE) ✅
<Route
  path="/student-dashboard"
  element={
    <PrivateRoute requiredRole="student">
      <StudentDashboard />
    </PrivateRoute>
  }
/>
```

### Issue 2: No Token Storage

```javascript
// Frontend should do this:
// After login
localStorage.setItem("token", response.token);
localStorage.setItem("user", JSON.stringify(response.user));

// On page load
const token = localStorage.getItem("token");
if (token) {
  validateToken(); // Check if still valid
}

// On logout
localStorage.removeItem("token");
localStorage.removeItem("user");
```

### Issue 3: No API Authentication

```javascript
// Current (BROKEN) ❌
fetch("/api/jobs"); // No auth header!

// Required (SECURE) ✅
fetch("/api/jobs", {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
```

### Issue 4: Hardcoded Credentials/Data

```javascript
// Current ❌
const profile = {
  fullName: "Alex Thompson",
  avatar: "https://i.pravatar.cc/150?img=7",
};

// Required ✅
const { currentUser } = useAuth(); // From context
const profile = currentUser; // Dynamic from user
```

---

## 📋 Before Launch Checklist

```
ARCHITECTURE
┌─ [ ] Backend server setup
├─ [ ] Database schema created
├─ [ ] API endpoints implemented
├─ [ ] Authentication flow tested
└─ [ ] API documentation written

FRONTEND REFACTORING
┌─ [ ] AuthContext created
├─ [ ] PrivateRoute component
├─ [ ] API service layer
├─ [ ] Global error handling
└─ [ ] Reusable components extracted

SECURITY
┌─ [ ] JWT tokens implemented
├─ [ ] CORS configured
├─ [ ] XSS protection
├─ [ ] CSRF tokens
├─ [ ] Rate limiting
└─ [ ] Password hashing (bcrypt)

TESTING
┌─ [ ] Login flow tested
├─ [ ] Job posting flow tested
├─ [ ] Search function tested
├─ [ ] Payment flow tested (staging)
├─ [ ] Mobile testing done
└─ [ ] Error scenarios tested

DEPLOYMENT
┌─ [ ] Environment variables setup
├─ [ ] Build process tested
├─ [ ] Backend deployed
├─ [ ] Frontend deployed
├─ [ ] SSL certificates
└─ [ ] Monitoring/logging setup
```

---

## 🚀 Launch Maturity Check

**Current State**: 🟡 30% READY

### Blocking Issues (Must Fix)

- ❌ No authentication system - **BLOCKER #1**
- ❌ No database - **BLOCKER #2**
- ❌ No API endpoints - **BLOCKER #3**

### Breaking Issues (Should Fix)

- ❌ No error handling
- ❌ No loading states
- ❌ No file uploads
- ❌ No real-time features

### Minor Issues (Can Fix Later)

- ⚠️ No analytics
- ⚠️ No email verification
- ⚠️ No two-factor auth
- ⚠️ Limited mobile testing

### Recommendation

```
DON'T LAUNCH until:
1. AuthContext is implemented ✅
2. Backend APIs are working ✅
3. Database is populated ✅
4. Login flow is tested ✅
5. Error handling is in place ✅

Estimated time to ready: 3-4 weeks
With current team of 2-3 developers
```

---

_Generated: March 29, 2026_  
_Document shows critical gaps and what needs to be built before launch_
