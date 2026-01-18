# Portfolio Website - MERN Stack

A fully functional multi-page portfolio website built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## 🌟 Features

- **Multi-page Application**: Home, About, Skills, Projects, and Contact pages
- **Modern UI**: Dark mode design with smooth animations and responsive layout
- **Contact Form**: Fully functional contact form with backend API integration
- **MongoDB Integration**: Contact form submissions saved to MongoDB database
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop devices

## 🛠️ Tech Stack

### Frontend
- React.js (Vite)
- React Router DOM
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- dotenv
- CORS

## 📁 Project Structure

```
mainportfolio/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── components/    # Reusable components (Navbar, Footer)
│   │   ├── pages/         # Page components (Home, About, Skills, Projects, Contact)
│   │   ├── services/      # API services (axios configuration)
│   │   ├── App.jsx        # Main app component with routing
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── server/                 # Node.js backend application
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── controllers/       # Route controllers
│   ├── server.js          # Server entry point
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Installation

#### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd mainportfolio
```

#### 2. Install Backend Dependencies

```bash
cd server
npm install
```

#### 3. Install Frontend Dependencies

```bash
cd ../client
npm install
```

#### 4. Environment Setup

**Backend Environment Variables:**

Create a `.env` file in the `server` directory:

```bash
cd server
cp env.example .env
```

Edit `.env` file with your MongoDB connection string:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
```

**For MongoDB Atlas:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
```

**Frontend Environment Variables (Optional):**

Create a `.env` file in the `client` directory:

```bash
cd client
cp .env.example .env
```

If your backend runs on a different URL in production, update:

```env
VITE_API_URL=http://localhost:5000/api
```

## 🏃 Running the Application

### Development Mode

#### Terminal 1 - Start Backend Server

```bash
cd server
npm run dev
```

The backend server will run on `http://localhost:5000`

#### Terminal 2 - Start Frontend Development Server

```bash
cd client
npm run dev
```

The frontend will run on `http://localhost:3000`

### Production Build

#### Build Frontend

```bash
cd client
npm run build
```

The production build will be in the `client/dist` directory.

#### Start Backend (Production)

```bash
cd server
npm start
```

## 🌐 Deployment

### Frontend Deployment (Vercel/Netlify)

1. **Build the frontend:**
   ```bash
   cd client
   npm run build
   ```

2. **Deploy `client/dist` folder:**
   - **Vercel:** Connect your GitHub repo and set build command: `npm run build` and output directory: `dist`
   - **Netlify:** Drag and drop the `dist` folder or connect GitHub repo

3. **Update API URL:**
   - Set environment variable `VITE_API_URL` to your backend API URL

### Backend Deployment (Render/Railway/Heroku)

1. **Upload server folder** to your hosting platform

2. **Set environment variables:**
   - `PORT` (usually set automatically by the platform)
   - `MONGODB_URI` (your MongoDB connection string)

3. **Install dependencies and start:**
   ```bash
   npm install
   npm start
   ```

### MongoDB Atlas Setup (Recommended for Production)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address (or use `0.0.0.0/0` for all IPs - development only)
5. Get your connection string and update `MONGODB_URI` in `.env`

## 📝 API Endpoints

### POST /api/contact

Submit a contact form message.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'm interested in working with you!"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Thank you for your message! I will get back to you soon.",
  "data": {
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Hello, I'm interested in working with you!",
    "_id": "...",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Response (400/500):**
```json
{
  "success": false,
  "message": "Error message here"
}
```

### GET /api/health

Health check endpoint.

**Response:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

## 📄 Pages

1. **Home** (`/`) - Landing page with hero section
2. **About** (`/about`) - Personal information and experience
3. **Skills** (`/skills`) - Technical skills and proficiency levels
4. **Projects** (`/projects`) - Portfolio projects showcase
5. **Contact** (`/contact`) - Contact form and information

## 🎨 Customization

### Personal Information

Update the following files with your information:
- `client/src/pages/Home.jsx` - Hero section
- `client/src/pages/About.jsx` - About content
- `client/src/pages/Skills.jsx` - Skills data
- `client/src/pages/Projects.jsx` - Projects data
- `client/src/components/Footer.jsx` - Footer information

### Styling

- Main styles: `client/src/index.css`
- Tailwind config: `client/tailwind.config.js`
- Color scheme can be modified in `tailwind.config.js`

## 🔧 Troubleshooting

### MongoDB Connection Issues

- Ensure MongoDB is running (if using local installation)
- Verify `MONGODB_URI` in `.env` file
- Check network connectivity for MongoDB Atlas
- Verify database user permissions

### CORS Errors

- Ensure backend CORS is configured (already included in code)
- Check that frontend API URL matches backend URL

### Port Already in Use

- Change `PORT` in server `.env` file
- Update frontend `.env` `VITE_API_URL` accordingly

## 📧 Contact

**Gourav Rajak**
- Email: gouravrajak585@gmail.com
- Phone: +91 6267548626
- Location: Pune, India

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ using MERN Stack**
