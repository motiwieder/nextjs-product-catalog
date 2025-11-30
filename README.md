# React Node SQLite Project

A full-stack application skeleton built with React TypeScript frontend, Node.js TypeScript backend, and SQLite database.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <your-repo-url>
   cd react-node-sqlite-project
   npm run install:all
   ```

2. **Set up environment variables:**
   ```bash
   # Copy environment template
   cp backend/env.example backend/.env
   
   # Edit backend/.env with your configuration
   ```

3. **Start development servers:**
   ```bash
   # Start both frontend and backend
   npm run dev
   
   # Or start individually:
   npm run dev:frontend  # Frontend on http://localhost:3000
   npm run dev:backend   # Backend on http://localhost:3001
   ```

## 📁 Project Structure

```
react-node-sqlite-project/
├── backend/                 # Node.js TypeScript backend
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Express middleware
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── types/          # TypeScript types
│   │   └── utils/          # Utility functions
│   ├── data/               # SQLite database files
│   └── package.json
├── frontend/               # React TypeScript frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API services
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Utility functions
│   │   └── contexts/       # React contexts
│   └── package.json
├── shared/                 # Shared types and utilities
│   ├── src/
│   │   ├── types.ts        # Common TypeScript types
│   │   └── utils.ts        # Common utility functions
│   └── package.json
└── package.json            # Root package.json
```

## 🛠️ Available Scripts

### Root Level
- `npm run dev` - Start both frontend and backend in development mode
- `npm run build` - Build both frontend and backend for production
- `npm run install:all` - Install dependencies for all packages
- `npm run clean` - Clean all node_modules and build directories

### Backend
- `npm run dev` - Start backend with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests

### Frontend
- `npm start` - Start React development server
- `npm run build` - Build React app for production
- `npm run test` - Run React tests
- `npm run lint` - Run ESLint

## 🗄️ Database

The project uses SQLite for simplicity. The database file is created automatically in `backend/data/database.sqlite`.

### Default Tables
- `users` - User accounts
- `posts` - Example posts table

## 🔧 Configuration

### Backend Environment Variables
Create `backend/.env` file:
```env
PORT=3001
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-change-in-production
DATABASE_PATH=./data/database.sqlite
CORS_ORIGIN=http://localhost:3000
```

### Frontend Environment Variables
Create `frontend/.env` file:
```env
REACT_APP_API_URL=http://localhost:3001/api
```

## 📦 Dependencies

### Backend
- **Express** - Web framework
- **TypeScript** - Type safety
- **SQLite3** - Database
- **CORS** - Cross-origin requests
- **Helmet** - Security headers
- **Morgan** - HTTP logging
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Material-UI** - Component library
- **React Router** - Client-side routing
- **Axios** - HTTP client

## 🚀 Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Production Start
```bash
# Backend
cd backend && npm start

# Frontend (serve static files)
cd frontend && npm run build
# Serve the build folder with a static server
```

## 📝 API Endpoints

### Health Check
- `GET /api/health` - Server health status

### Users (to be implemented)
- `POST /api/users` - Create user
- `GET /api/users/:id` - Get user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Posts (to be implemented)
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create post
- `GET /api/posts/:id` - Get post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details
