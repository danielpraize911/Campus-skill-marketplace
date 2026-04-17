# CSM Backend - Project Structure

## Directory Overview

```
CSM-Backend/
├── src/
│   ├── config/          # Configuration files (database, constants)
│   ├── models/          # Mongoose schemas
│   ├── controllers/     # Business logic & route handlers
│   ├── routes/          # API route definitions
│   ├── middleware/      # Custom middleware (auth, error, validation)
│   └── utils/           # Utility functions & helpers
├── logs/                # Application logs
├── uploads/             # User-uploaded files
├── server.js            # Main entry point
├── package.json         # Dependencies
├── .env.example         # Environment template
└── .gitignore           # Git ignore rules
```

## Installation & Setup

### 1. Install Dependencies

```bash
cd CSM-Backend
npm install
```

### 2. Create .env File

Copy from `.env.example` and configure:

```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/csm-marketplace
JWT_SECRET=your-secret-key
NODE_ENV=development
```

### 3. Start Development Server

```bash
npm run dev
```

Server will run on `http://localhost:5000`

## API Endpoints

### Health Check

- `GET /api/health` - Check server status

## Next Steps

- [ ] Configure MongoDB connection (Step 2-4)
- [ ] Create data models (Step 6-10)
- [ ] Build API routes & controllers (Step 11-15)
- [ ] Add authentication (Step 11)
- [ ] Test with Postman (Step 17)
