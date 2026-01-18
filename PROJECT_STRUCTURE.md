# 📁 Portfolio Project Structure

## Complete File Tree

```
mainportfolio/
│
├── 📄 README.md                          # Main documentation
├── 📄 SETUP.md                           # Quick setup guide
├── 📄 PROJECT_STRUCTURE.md               # This file
│
├── 📂 client/                             # React Frontend Application
│   ├── 📄 .gitignore
│   ├── 📄 index.html                     # HTML entry point
│   ├── 📄 package.json                   # Frontend dependencies
│   ├── 📄 vite.config.js                 # Vite configuration
│   ├── 📄 tailwind.config.js             # Tailwind CSS configuration
│   ├── 📄 postcss.config.js              # PostCSS configuration
│   │
│   └── 📂 src/
│       ├── 📄 main.jsx                   # React entry point
│       ├── 📄 App.jsx                    # Main app component with routing
│       ├── 📄 index.css                  # Global styles & animations
│       │
│       ├── 📂 components/                # Reusable components
│       │   ├── 📄 Navbar.jsx            # Navigation bar (sticky, responsive)
│       │   └── 📄 Footer.jsx            # Footer component
│       │
│       ├── 📂 pages/                     # Page components
│       │   ├── 📄 Home.jsx              # Landing page / Hero section
│       │   ├── 📄 About.jsx             # About me page
│       │   ├── 📄 Skills.jsx            # Skills showcase page
│       │   ├── 📄 Projects.jsx          # Projects portfolio page
│       │   └── 📄 Contact.jsx           # Contact form page
│       │
│       └── 📂 services/                  # API services
│           └── 📄 api.js                 # Axios configuration & API calls
│
└── 📂 server/                             # Node.js Backend Application
    ├── 📄 .gitignore
    ├── 📄 package.json                   # Backend dependencies
    ├── 📄 server.js                      # Express server entry point
    ├── 📄 env.example                    # Environment variables template
    │
    ├── 📂 models/                        # MongoDB Mongoose models
    │   └── 📄 Contact.js                 # Contact form model schema
    │
    ├── 📂 controllers/                   # Route controllers
    │   └── 📄 contactController.js       # Contact form logic
    │
    └── 📂 routes/                        # API routes
        └── 📄 contactRoutes.js           # Contact API endpoints
```

## 📋 File Descriptions

### Frontend (Client)

#### Configuration Files
- **`package.json`** - Frontend dependencies (React, Vite, Tailwind, Axios, React Router)
- **`vite.config.js`** - Vite bundler configuration with proxy for API calls
- **`tailwind.config.js`** - Tailwind CSS theme customization
- **`postcss.config.js`** - PostCSS processor configuration
- **`index.html`** - HTML entry point

#### Source Files
- **`main.jsx`** - React application entry point
- **`App.jsx`** - Main app component with React Router setup
- **`index.css`** - Global styles, animations, and Tailwind directives

#### Components
- **`Navbar.jsx`** - Sticky navigation bar with mobile menu
- **`Footer.jsx`** - Footer with contact info and links

#### Pages
- **`Home.jsx`** - Hero section with introduction and call-to-action
- **`About.jsx`** - Personal information, summary, and experience
- **`Skills.jsx`** - Technical skills with progress bars
- **`Projects.jsx`** - Portfolio projects showcase
- **`Contact.jsx`** - Contact form with validation and API integration

#### Services
- **`api.js`** - Axios instance and API service functions

### Backend (Server)

#### Configuration Files
- **`package.json`** - Backend dependencies (Express, Mongoose, CORS, dotenv)
- **`server.js`** - Express server setup and MongoDB connection
- **`env.example`** - Environment variables template

#### Models
- **`Contact.js`** - Mongoose schema for contact form submissions

#### Controllers
- **`contactController.js`** - Business logic for contact form (create, getAll)

#### Routes
- **`contactRoutes.js`** - API route definitions for contact endpoints

## 🎯 Key Features

### Frontend Features
✅ Multi-page routing with React Router  
✅ Responsive design (mobile, tablet, desktop)  
✅ Dark mode UI theme  
✅ Smooth animations and transitions  
✅ Sticky navbar with active route highlighting  
✅ Contact form with real-time validation  
✅ Axios integration for API calls  
✅ Tailwind CSS for styling  

### Backend Features
✅ RESTful API with Express.js  
✅ MongoDB database integration  
✅ Input validation and error handling  
✅ CORS enabled for frontend communication  
✅ Environment variable configuration  
✅ Mongoose ODM for database operations  

## 📊 Technology Stack

### Frontend
- React 18.2
- Vite 5.0
- React Router DOM 6.20
- Tailwind CSS 3.3
- Axios 1.6

### Backend
- Node.js
- Express.js 4.18
- MongoDB (Mongoose 8.0)
- dotenv 16.3
- CORS 2.8

## 🔗 API Endpoints

### POST `/api/contact`
Submit contact form message
- **Body:** `{ name, email, message }`
- **Response:** Success/Error message with data

### GET `/api/health`
Health check endpoint
- **Response:** Server status

## 📱 Pages

1. **Home** (`/`) - Landing page
2. **About** (`/about`) - Personal information
3. **Skills** (`/skills`) - Technical skills
4. **Projects** (`/projects`) - Portfolio projects
5. **Contact** (`/contact`) - Contact form

## 🚀 Quick Start

```bash
# Install backend dependencies
cd server && npm install

# Install frontend dependencies
cd ../client && npm install

# Run backend (Terminal 1)
cd server && npm run dev

# Run frontend (Terminal 2)
cd client && npm run dev
```

## 📝 Environment Variables

### Server (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
```

### Client (.env - optional)
```env
VITE_API_URL=http://localhost:5000/api
```

---

**Total Files Created:** 25+ files
**Lines of Code:** ~2000+ lines
**Ready to Deploy:** ✅ Yes
