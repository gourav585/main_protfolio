# 🚀 EXACT STEP-BY-STEP GUIDE TO RUN YOUR PORTFOLIO PROJECT

## 📋 PREREQUISITES CHECK

Before starting, make sure you have:
- ✅ Node.js installed (check with: `node --version`)
- ✅ npm installed (check with: `npm --version`)
- ✅ MongoDB installed (local) OR MongoDB Atlas account

---

## 🎯 STEP 1: BACKEND SETUP (Node.js + MongoDB)

### Step 1.1: Open Server Folder
```bash
cd server
```

### Step 1.2: Install Backend Dependencies
```bash
npm install
```

**Expected Output:**
```
added 50 packages, and audited 51 packages in 5s
```

### Step 1.3: Create .env File

**Option A: Using Command Line (Windows PowerShell)**
```powershell
cd server
New-Item -Path .env -ItemType File
```

**Option B: Using Notepad**
1. Open Notepad
2. Save file in `server` folder
3. File name: `.env` (with the dot at the beginning)
4. Make sure "All Files" is selected when saving

### Step 1.4: Add Content to .env File

Open `server/.env` file and add these lines:

**For Local MongoDB:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
```

**For MongoDB Atlas (Cloud):**
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
```

**Replace:**
- `username` with your MongoDB Atlas username
- `password` with your MongoDB Atlas password
- `cluster` with your cluster name

### Step 1.5: Start MongoDB (Local Only)

**If using local MongoDB:**
1. Open MongoDB Compass OR
2. Run MongoDB service:
   ```bash
   mongod
   ```
   OR ensure MongoDB service is running in Windows Services

### Step 1.6: Start Backend Server

Open **Terminal/PowerShell** and run:
```bash
cd server
npm run dev
```

**✅ SUCCESS OUTPUT:**
```
Connected to MongoDB
Server is running on port 5000
```

**❌ ERROR - Port Already in Use:**
```
Error: listen EADDRINUSE: address already in use :::5000
```
**FIX:** Change port in `server/.env`:
```env
PORT=5001
```
Then update frontend `vite.config.js` proxy target to `http://localhost:5001`

**❌ ERROR - MongoDB Connection Failed:**
```
MongoDB connection error: MongoServerError: ...
```
**FIXES:**
1. Check if MongoDB is running (local)
2. Verify `.env` file exists and has correct MONGODB_URI
3. Check MongoDB Atlas IP whitelist (if using Atlas)
4. Verify username/password are correct

---

## 🎨 STEP 2: FRONTEND SETUP (React)

### Step 2.1: Open New Terminal/PowerShell Window

**IMPORTANT:** Keep backend terminal running, open a NEW terminal for frontend.

### Step 2.2: Navigate to Client Folder
```bash
cd client
```

### Step 2.3: Install Frontend Dependencies
```bash
npm install
```

**Expected Output:**
```
added 100+ packages, and audited 200+ packages in 15s
```

### Step 2.4: Start Frontend Development Server
```bash
npm run dev
```

**✅ SUCCESS OUTPUT:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

**❌ ERROR - Port Already in Use:**
If port 3000 is busy, Vite will automatically use next available port (3001, 3002, etc.)
Check the terminal output for the actual port.

---

## 🌐 STEP 3: OPEN YOUR PROJECT IN BROWSER

### Frontend URLs:

**Main URL:**
```
http://localhost:3000
```

**All Pages:**
- Home: `http://localhost:3000/`
- About: `http://localhost:3000/about`
- Skills: `http://localhost:3000/skills`
- Projects: `http://localhost:3000/projects`
- Contact: `http://localhost:3000/contact`

### Backend API URLs:

**Health Check:**
```
http://localhost:5000/api/health
```

**Expected Response:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

**Contact API:**
```
http://localhost:5000/api/contact
```

---

## ✅ STEP 4: VERIFY FRONTEND AND BACKEND ARE CONNECTED

### Test 1: Open Health Check in Browser
1. Open browser
2. Go to: `http://localhost:5000/api/health`
3. **Expected:** You see `{"status":"OK","message":"Server is running"}`

### Test 2: Check Frontend Can Reach Backend
1. Open browser DevTools (F12)
2. Go to Network tab
3. Navigate to Contact page: `http://localhost:3000/contact`
4. Submit form
5. **Expected:** You see a request to `http://localhost:3000/api/contact` with status 201

### Test 3: Check Browser Console
1. Open browser Console (F12)
2. **Expected:** No CORS errors, no axios errors
3. **If errors:** Check backend is running and CORS is enabled

---

## 📝 STEP 5: TEST CONTACT FORM

### Step 5.1: Open Contact Page
```
http://localhost:3000/contact
```

### Step 5.2: Fill Contact Form
1. **Name:** Enter your name (e.g., "John Doe")
2. **Email:** Enter valid email (e.g., "john@example.com")
3. **Message:** Enter message (minimum 10 characters)

### Step 5.3: Submit Form
Click "Send Message" button

### Step 5.4: Verify Success

**✅ SUCCESS MESSAGE:**
You should see green success message:
```
Thank you for your message! I will get back to you soon.
```

**❌ ERROR MESSAGES:**
- Red error message means validation failed or API error
- Check form fields are filled correctly
- Check backend is running

---

## 💾 STEP 6: VERIFY DATA SAVED IN MONGODB

### Method 1: Using MongoDB Compass

1. **Open MongoDB Compass**
2. **Connect to your database:**
   - Local: `mongodb://localhost:27017`
   - Atlas: Your connection string from Atlas
3. **Navigate to database:**
   - Database name: `portfolio`
   - Collection name: `contacts`
4. **View Documents:**
   - You should see your submitted contact form data
   - Fields: `name`, `email`, `message`, `createdAt`

### Method 2: Using MongoDB Shell (mongosh)

```bash
mongosh
use portfolio
db.contacts.find().pretty()
```

**Expected Output:**
```json
{
  _id: ObjectId("..."),
  name: "John Doe",
  email: "john@example.com",
  message: "Your message here",
  createdAt: ISODate("2024-01-01T...")
}
```

### Method 3: Using Backend API

Open browser and go to:
```
http://localhost:5000/api/contact
```

**Note:** This endpoint returns all contact submissions (if GET is enabled).

---

## 🔧 COMMON ERRORS & FIXES

### Error 1: "Port 5000 already in use"
**Symptom:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Fix:**
1. Find process using port 5000:
   ```bash
   netstat -ano | findstr :5000
   ```
2. Kill the process (replace PID with actual process ID):
   ```bash
   taskkill /PID <PID> /F
   ```
   OR
3. Change port in `server/.env`:
   ```env
   PORT=5001
   ```
   Then update `client/vite.config.js` proxy target

### Error 2: "MongoDB connection error"
**Symptom:**
```
MongoDB connection error: MongoServerError: ...
```

**Fixes:**
1. **Local MongoDB:**
   - Ensure MongoDB service is running
   - Check: `mongod` command runs successfully
   - Verify connection string: `mongodb://localhost:27017/portfolio`

2. **MongoDB Atlas:**
   - Verify username and password in connection string
   - Check IP whitelist includes `0.0.0.0/0` (or your IP)
   - Verify cluster is running
   - Check network access in Atlas dashboard

### Error 3: "Axios Network Error"
**Symptom:**
```
Network Error
POST http://localhost:5000/api/contact net::ERR_CONNECTION_REFUSED
```

**Fixes:**
1. Check backend is running (Terminal 1)
2. Verify backend URL matches in `client/src/services/api.js`
3. Check backend port matches frontend proxy in `vite.config.js`
4. Ensure `.env` file exists in `server` folder

### Error 4: "Module not found" or "Cannot find module"
**Symptom:**
```
Error: Cannot find module 'express'
```

**Fix:**
```bash
cd server
npm install
```

Or for frontend:
```bash
cd client
npm install
```

### Error 5: "React Router not working" or 404 errors
**Symptom:**
- Pages show 404 when navigating
- Refresh causes 404

**Fix:**
This is normal for React Router. Ensure you're using `http://localhost:3000/` not file://

---

## ✅ FINAL VERIFICATION CHECKLIST

Before considering project "working correctly", verify:

- [ ] Backend terminal shows: "Connected to MongoDB" and "Server is running on port 5000"
- [ ] Frontend terminal shows: "Local: http://localhost:3000/"
- [ ] Browser opens `http://localhost:3000` and shows Home page
- [ ] Navigation works (can click Home, About, Skills, Projects, Contact)
- [ ] Contact form displays correctly at `http://localhost:3000/contact`
- [ ] Contact form submits successfully (green success message)
- [ ] Data appears in MongoDB (check with Compass or mongosh)
- [ ] Health check works: `http://localhost:5000/api/health` returns JSON
- [ ] No console errors in browser DevTools
- [ ] All pages render correctly (responsive design works)

---

## 📊 SUMMARY OF COMMANDS

### Backend (Terminal 1):
```bash
cd server
npm install
# Create .env file with MongoDB connection
npm run dev
```
**URL:** `http://localhost:5000`

### Frontend (Terminal 2):
```bash
cd client
npm install
npm run dev
```
**URL:** `http://localhost:3000`

### Test URLs:
- Frontend: `http://localhost:3000`
- Backend Health: `http://localhost:5000/api/health`
- Contact Form: `http://localhost:3000/contact`

---

## 🆘 STILL HAVING ISSUES?

1. **Check both terminals are running** (backend + frontend)
2. **Verify .env file exists** in `server` folder
3. **Check MongoDB is running** (local or Atlas)
4. **Clear browser cache** and hard refresh (Ctrl+Shift+R)
5. **Check firewall** isn't blocking ports 3000 or 5000
6. **Verify Node.js version:** `node --version` (should be 16+)

---

**✅ Your project is ready when you can:**
1. See the portfolio homepage at `http://localhost:3000`
2. Navigate between all pages
3. Submit contact form successfully
4. See data saved in MongoDB
