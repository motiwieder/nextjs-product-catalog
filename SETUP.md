# Development Setup Guide

## Prerequisites

Before you begin, make sure you have the following installed:

### Required Software
1. **Node.js** (v16 or higher)
   - Download from: https://nodejs.org/
   - Choose the LTS (Long Term Support) version
   - This includes npm (Node Package Manager)

2. **Git** (for version control)
   - Download from: https://git-scm.com/

### Optional but Recommended
3. **Visual Studio Code** (code editor)
   - Download from: https://code.visualstudio.com/
   - Recommended extensions:
     - TypeScript Importer
     - ES7+ React/Redux/React-Native snippets
     - Prettier - Code formatter
     - ESLint

4. **SQLite Browser** (database management)
   - Download from: https://sqlitebrowser.org/

## Installation Steps

### 1. Install Node.js
- Go to https://nodejs.org/
- Download the LTS version
- Run the installer and follow the instructions
- Verify installation:
  ```bash
  node --version
  npm --version
  ```

### 2. Clone/Download the Project
If you have Git:
```bash
git clone <your-repo-url>
cd react-node-sqlite-project
```

Or download the project files to your computer.

### 3. Install Project Dependencies
```bash
# Install root dependencies
npm install

# Install all dependencies (backend, frontend, shared)
npm run install:all
```

### 4. Set Up Environment Variables

#### Backend Environment
```bash
# Copy the example environment file
cp backend/env.example backend/.env

# Edit backend/.env with your preferred settings
```

Default backend/.env content:
```env
PORT=3001
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-change-in-production
DATABASE_PATH=./data/database.sqlite
CORS_ORIGIN=http://localhost:3000
```

#### Frontend Environment (Optional)
```bash
# Create frontend/.env file
echo "REACT_APP_API_URL=http://localhost:3001/api" > frontend/.env
```

### 5. Start Development Servers

#### Option 1: Start Both Servers Together
```bash
npm run dev
```
This will start:
- Backend on http://localhost:3001
- Frontend on http://localhost:3000

#### Option 2: Start Servers Individually
```bash
# Terminal 1 - Backend
npm run dev:backend

# Terminal 2 - Frontend
npm run dev:frontend
```

### 6. Verify Installation

1. **Backend Health Check:**
   - Open http://localhost:3001/api/health
   - You should see: `{"status":"OK","message":"Server is running","timestamp":"..."}`

2. **Frontend:**
   - Open http://localhost:3000
   - You should see the React app with "Welcome to React Node SQLite App"

## Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Kill process on port 3000
   npx kill-port 3000
   
   # Kill process on port 3001
   npx kill-port 3001
   ```

2. **Permission Errors (Windows)**
   - Run PowerShell as Administrator
   - Or use Git Bash instead of PowerShell

3. **Node Modules Issues**
   ```bash
   # Clean and reinstall
   npm run clean
   npm run install:all
   ```

4. **TypeScript Errors**
   ```bash
   # Rebuild TypeScript
   cd backend && npm run build
   cd ../frontend && npm run build
   ```

### Getting Help

- Check the console for error messages
- Ensure all dependencies are installed
- Verify environment variables are set correctly
- Make sure ports 3000 and 3001 are available

## Next Steps

Once everything is running:

1. **Explore the Code:**
   - Check `backend/src/index.ts` for the main server file
   - Check `frontend/src/App.tsx` for the main React component

2. **Database:**
   - The SQLite database will be created automatically
   - Location: `backend/data/database.sqlite`

3. **Start Building:**
   - Add new API endpoints in `backend/src/routes/`
   - Add new React components in `frontend/src/components/`
   - Use shared types from `shared/src/types.ts`

## Development Workflow

1. **Make Changes:**
   - Edit files in your preferred editor
   - The development servers will auto-reload

2. **Test Changes:**
   - Frontend changes appear immediately
   - Backend changes require server restart

3. **Build for Production:**
   ```bash
   npm run build
   ```

Happy coding! 🚀
