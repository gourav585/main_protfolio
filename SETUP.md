# Quick Setup Guide

## Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas account)
- npm or yarn

## Step-by-Step Setup

### 1. Backend Setup

```bash
cd server
npm install
```

Create `.env` file in `server/` folder:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
```

For MongoDB Atlas:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
```

### 2. Frontend Setup

```bash
cd client
npm install
```

Create `.env` file in `client/` folder (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### 4. Access Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Troubleshooting

1. **MongoDB Connection Error**: Ensure MongoDB is running or Atlas connection string is correct
2. **Port Already in Use**: Change PORT in server/.env file
3. **CORS Error**: Backend already configured for CORS
