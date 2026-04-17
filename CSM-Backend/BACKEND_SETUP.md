# CSM Backend - Campus Skill Marketplace API

A fully-featured Node.js/Express backend API for the Campus Skill Marketplace application with MongoDB, authentication, and complete CRUD operations.

## 🚀 Quick Start

### Prerequisites

- Node.js (v16+)
- MongoDB (running locally or remote URI)
- npm or yarn

### Installation

1. **Install Dependencies**

```bash
npm install
```

2. **Set Up Environment Variables**

```bash
# Create .env file from template
cp .env.example .env

# Update .env with your MongoDB URI and JWT secret
MONGODB_URI=mongodb://localhost:27017/csm-marketplace
JWT_SECRET=your-secret-key-12345
PORT=5000
```

3. **Seed Test Data (Optional)**

```bash
npm run seed
```

4. **Start Development Server**

```bash
npm run dev
```

Server runs on `http://localhost:5000`

---

## 📂 Project Structure

```
src/
├── config/
│   └── database.js           # MongoDB connection setup
├── models/
│   ├── User.js              # User schema (students, clients, admins)
│   ├── Job.js               # Job posting schema
│   ├── Message.js           # Messaging schema
│   ├── Transaction.js       # Payment transaction schema
│   ├── Review.js            # Rating and review schema
│   └── index.js             # Model exports
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── userController.js    # User CRUD operations
│   ├── jobController.js     # Job CRUD operations
│   ├── messageController.js # Messaging logic
│   └── transactionController.js # Payment logic
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   ├── userRoutes.js        # User endpoints
│   ├── jobRoutes.js         # Job endpoints
│   ├── messageRoutes.js     # Message endpoints
│   └── transactionRoutes.js # Transaction endpoints
├── middleware/
│   ├── auth.js              # JWT authentication & authorization
│   └── errorHandler.js      # Global error handling
└── utils/
    └── [utility functions]
```

---

## 🔐 Authentication

### Register User

```bash
POST /api/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student"    # or "client" or "admin"
}
```

### Login

```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { ... }
}
```

### Use Token in Requests

```bash
Authorization: Bearer {YOUR_TOKEN}
```

---

## 📡 API Endpoints

### Health Check

- `GET /api/health` - Server status check

### Authentication

- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (protected)
- `POST /api/auth/logout` - Logout (protected)

### Users

- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID
- `GET /api/users/profile/:userId` - Get public profile
- `GET /api/users/role/:role` - Get users by role (student/client/admin)
- `GET /api/users/top/rated` - Get top 10 rated users
- `PUT /api/users/:id` - Update user profile (protected)
- `DELETE /api/users/:id` - Delete user (protected)

### Jobs

- `GET /api/jobs` - Get all jobs (with filters)
  - Query params: `category`, `status`, `search`
- `GET /api/jobs/:id` - Get job details
- `POST /api/jobs` - Create job (client only, protected)
- `PUT /api/jobs/:id` - Update job (protected)
- `DELETE /api/jobs/:id` - Delete job (protected)
- `POST /api/jobs/:id/apply` - Apply for job (student only, protected)
- `PUT /api/jobs/:jobId/accept/:applicationId` - Accept application (protected)
- `GET /api/jobs/client/:clientId` - Get jobs by client (protected)

### Messages

- `GET /api/messages/conversations/list` - Get all conversations (protected)
- `GET /api/messages/:userId` - Get conversation with user (protected)
- `GET /api/messages/:id` - Get single message (protected)
- `POST /api/messages` - Send message (protected)
- `PUT /api/messages/:id/read` - Mark message as read (protected)
- `DELETE /api/messages/:id` - Delete message (protected)
- `GET /api/messages/unread/count` - Get unread count (protected)

### Transactions

- `GET /api/transactions` - Get all transactions (admin only, protected)
- `GET /api/transactions/:id` - Get transaction details (protected)
- `POST /api/transactions` - Create transaction (client only, protected)
- `PUT /api/transactions/:id/status` - Update status (admin only, protected)
- `GET /api/transactions/client/:clientId` - Get client transactions (protected)
- `GET /api/transactions/student/:studentId` - Get student transactions (protected)
- `GET /api/transactions/stats` - Get transaction stats (admin only, protected)
- `PUT /api/transactions/:id/cancel` - Cancel transaction (protected)

---

## 📊 Data Models

### User

- Basic info: firstName, lastName, email, password
- Role-based: student, client, admin
- Profile: bio, location, profilePicture
- Skills: array of skill tags
- Rating & completedJobs (students)
- Company info (clients)

### Job

- Title, description, category
- Budget, deadline, status
- Assigned student, client reference
- Applications array with cover letters
- Skills required, experience level

### Message

- Sender/receiver references
- Content and attachments
- Read status and timestamp
- Job reference (optional)

### Transaction

- Client/student/job references
- Amount, currency, payment method
- Status tracking
- Platform fee calculation

### Review

- Reviewer/reviewee references
- Rating and category ratings
- Comments and responses
- Review type (student vs client)

---

## 🧪 Testing with Postman

1. **Import Collection**
   - Open Postman
   - Import `Postman_Collection.json`

2. **Set Variables**
   - Click "Variables" tab
   - Set `YOUR_TOKEN` after login
   - Set IDs for testing

3. **Test Endpoints**
   - Start with `/api/health`
   - Register & login
   - Copy token and add to headers
   - Test protected routes

---

## 🌱 Seed Database with Test Data

Generate sample users, jobs, messages, transactions:

```bash
npm run seed
```

This creates:

- 3 student accounts
- 2 client accounts
- 3 job postings
- 3 messages
- 2 transactions
- 2 reviews

---

## 🔑 Available Scripts

| Command        | Description                      |
| -------------- | -------------------------------- |
| `npm start`    | Run production server            |
| `npm run dev`  | Run dev server with nodemon      |
| `npm run seed` | Populate database with test data |

---

## 🛡️ Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Role-based authorization
- Protected routes
- Input validation
- Error handling middleware
- CORS enabled

---

## 📝 Notes

- Default JWT expires in 7 days
- Platform fee: 10% of transaction
- Admin roles: super, moderator, support
- MongoDB indexes on frequently queried fields

---

## 🚧 Next Steps for Frontend Integration

1. Install Axios or fetch library on frontend
2. Create API service layer (`src/services/api.js`)
3. Set up interceptors for authentication
4. Connect React components to API endpoints
5. Handle loading/error states with context
6. Implement token refresh logic in AuthContext
7. Connect ProfileContext to backend user data

---

## 📞 Backend is Ready!

All endpoints are production-ready and can be connected to the frontend immediately.
