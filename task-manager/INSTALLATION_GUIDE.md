# Installation Guide - Collaborative Task Manager

Complete step-by-step installation instructions for all setup methods.

## Prerequisites

### System Requirements
- **OS:** Windows, macOS, or Linux
- **RAM:** 2GB minimum (4GB recommended)
- **Disk Space:** 1GB minimum

### Required Software

#### Option 1: Docker (Recommended)
- Docker Desktop (includes Docker and Docker Compose)
  - Download: https://www.docker.com/products/docker-desktop
  - Version: 20.10+ recommended

#### Option 2: Manual Setup
- **Node.js:** v14.0.0 or higher
  - Download: https://nodejs.org/
  - Verify: `node --version`
- **npm:** v6.0.0 or higher (comes with Node.js)
  - Verify: `npm --version`
- **PostgreSQL:** v12.0 or higher
  - Download: https://www.postgresql.org/download/
  - Verify: `psql --version`

## Installation Method 1: Docker (Recommended)

### Step 1: Install Docker
1. Download Docker Desktop from https://www.docker.com/products/docker-desktop
2. Run the installer
3. Follow the installation wizard
4. Restart your computer
5. Verify installation:
   ```bash
   docker --version
   docker-compose --version
   ```

### Step 2: Clone/Download Project
```bash
# Navigate to your projects directory
cd ~/projects

# Clone the repository (or download and extract)
git clone <repository-url>
cd task-manager
```

### Step 3: Start Services
```bash
# Build and start all services
docker-compose up --build
```

This will:
- Create PostgreSQL database
- Build backend image
- Build frontend image
- Start all services
- Wait for database to be ready

### Step 4: Access Application
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Database:** localhost:5432

### Step 5: Create Test Accounts
1. Go to http://localhost:3000
2. Click "Sign up"
3. Create manager account:
   - Name: Manager User
   - Email: manager@example.com
   - Password: password123
   - Role: Manager
4. Create user account:
   - Name: Regular User
   - Email: user@example.com
   - Password: password123
   - Role: User

### Step 6: Test Features
1. Login as manager
2. Create a task
3. Assign to user
4. Logout and login as user
5. Update task status

### Stopping Services
```bash
# Stop all services
docker-compose down

# Stop and remove volumes (clears database)
docker-compose down -v
```

### Viewing Logs
```bash
# View all logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres
```

## Installation Method 2: Manual Setup (Windows)

### Step 1: Install Node.js
1. Download from https://nodejs.org/
2. Run the installer
3. Follow the installation wizard
4. Accept default options
5. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Step 2: Install PostgreSQL
1. Download from https://www.postgresql.org/download/windows/
2. Run the installer
3. Follow the installation wizard
4. Remember the password you set for postgres user
5. Keep default port 5432
6. Verify installation:
   ```bash
   psql --version
   ```

### Step 3: Create Database
1. Open Command Prompt or PowerShell
2. Connect to PostgreSQL:
   ```bash
   psql -U postgres
   ```
3. Enter the password you set during installation
4. Create database:
   ```sql
   CREATE DATABASE task_manager;
   \q
   ```

### Step 4: Setup Backend
1. Open Command Prompt/PowerShell
2. Navigate to backend directory:
   ```bash
   cd path\to\task-manager\backend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create .env file:
   ```bash
   copy .env.example .env
   ```
5. Edit `.env` with your PostgreSQL password:
   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=task_manager
   DB_USER=postgres
   DB_PASSWORD=your_password_here
   JWT_SECRET=your_secret_key_here
   PORT=5000
   NODE_ENV=development
   ```
6. Start backend:
   ```bash
   npm run dev
   ```
   Backend will run on http://localhost:5000

### Step 5: Setup Frontend (New Terminal)
1. Open new Command Prompt/PowerShell
2. Navigate to frontend directory:
   ```bash
   cd path\to\task-manager\frontend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create .env file:
   ```bash
   copy .env.example .env
   ```
5. Verify `.env` contains:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```
6. Start frontend:
   ```bash
   npm start
   ```
   Frontend will open at http://localhost:3000

### Step 6: Create Test Accounts
Follow the same steps as Docker method (Step 5-6 above)

## Installation Method 3: Manual Setup (macOS)

### Step 1: Install Node.js
```bash
# Using Homebrew (recommended)
brew install node

# Or download from https://nodejs.org/

# Verify installation
node --version
npm --version
```

### Step 2: Install PostgreSQL
```bash
# Using Homebrew
brew install postgresql

# Start PostgreSQL service
brew services start postgresql

# Verify installation
psql --version
```

### Step 3: Create Database
```bash
# Connect to PostgreSQL
psql postgres

# Create database
CREATE DATABASE task_manager;
\q
```

### Step 4: Setup Backend
```bash
cd ~/path/to/task-manager/backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your settings
nano .env
# (or use your preferred editor)

# Start backend
npm run dev
```

### Step 5: Setup Frontend (New Terminal)
```bash
cd ~/path/to/task-manager/frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start frontend
npm start
```

### Step 6: Create Test Accounts
Follow the same steps as Docker method (Step 5-6 above)

## Installation Method 4: Manual Setup (Linux)

### Step 1: Install Node.js
```bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version
npm --version
```

### Step 2: Install PostgreSQL
```bash
# Ubuntu/Debian
sudo apt-get update
sudo apt-get install -y postgresql postgresql-contrib

# Start PostgreSQL service
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Verify installation
psql --version
```

### Step 3: Create Database
```bash
# Connect to PostgreSQL
sudo -u postgres psql

# Create database
CREATE DATABASE task_manager;
\q
```

### Step 4: Setup Backend
```bash
cd ~/path/to/task-manager/backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your settings
nano .env

# Start backend
npm run dev
```

### Step 5: Setup Frontend (New Terminal)
```bash
cd ~/path/to/task-manager/frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start frontend
npm start
```

### Step 6: Create Test Accounts
Follow the same steps as Docker method (Step 5-6 above)

## Troubleshooting Installation

### Docker Issues

**Docker daemon not running**
- Restart Docker Desktop
- On Linux: `sudo systemctl start docker`

**Port already in use**
- Change ports in docker-compose.yml
- Or stop other services using those ports

**Database won't initialize**
- Delete volumes: `docker-compose down -v`
- Rebuild: `docker-compose up --build`

### Node.js/npm Issues

**npm install fails**
```bash
# Clear npm cache
npm cache clean --force

# Try installing again
npm install
```

**Port 3000 or 5000 already in use**
```bash
# Windows - Find process using port
netstat -ano | findstr :3000

# Kill process
taskkill /PID <PID> /F

# macOS/Linux - Find process
lsof -i :3000

# Kill process
kill -9 <PID>
```

### PostgreSQL Issues

**Connection refused**
- Ensure PostgreSQL is running
- Check credentials in .env
- Verify database exists

**Database already exists**
```bash
psql -U postgres
DROP DATABASE task_manager;
CREATE DATABASE task_manager;
\q
```

**Wrong password**
- Reset PostgreSQL password:
  - Windows: Use pgAdmin
  - macOS/Linux: `sudo -u postgres psql` then `ALTER USER postgres WITH PASSWORD 'new_password';`

### Frontend Issues

**REACT_APP_API_URL not working**
- Ensure backend is running on port 5000
- Check .env file in frontend directory
- Restart frontend: Stop and run `npm start` again

**Blank page or errors**
- Clear browser cache: Ctrl+Shift+Delete
- Check browser console for errors
- Verify backend is running

### Backend Issues

**Database connection error**
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
- Start PostgreSQL service
- Verify database credentials in .env
- Check database exists

**Port 5000 already in use**
- Change PORT in .env
- Or kill process using port 5000

## Verification Checklist

After installation, verify everything works:

- [ ] Docker running (if using Docker)
- [ ] PostgreSQL running
- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] Can access frontend in browser
- [ ] Can create account
- [ ] Can login
- [ ] Can create task (as manager)
- [ ] Can update task status
- [ ] Dark mode toggle works
- [ ] Can logout

## Next Steps

1. ✅ Installation complete
2. Read [QUICK_START.md](./QUICK_START.md)
3. Create test accounts
4. Explore features
5. Review [API.md](./API.md)
6. Deploy using [DEPLOYMENT.md](./DEPLOYMENT.md)

## Getting Help

### Check Documentation
- [QUICK_START.md](./QUICK_START.md) - Getting started
- [README.md](./README.md) - Full documentation
- [TESTING.md](./TESTING.md) - Testing guide
- [API.md](./API.md) - API reference

### Common Issues
See troubleshooting section above

### View Logs
- Docker: `docker-compose logs -f`
- Backend: Check terminal where `npm run dev` runs
- Frontend: Check browser console (F12)
- PostgreSQL: Check system logs

## System Specifications

### Minimum Requirements
- 2GB RAM
- 1GB disk space
- Dual-core processor

### Recommended Requirements
- 4GB RAM
- 2GB disk space
- Quad-core processor

### Tested On
- Windows 10/11
- macOS 10.15+
- Ubuntu 20.04+
- Docker Desktop 4.0+

## Support

For installation issues:
1. Check this guide's troubleshooting section
2. Review [QUICK_START.md](./QUICK_START.md)
3. Check browser console (F12)
4. Check backend logs
5. Verify all prerequisites are installed

---

**Installation Guide Version:** 1.0
**Last Updated:** December 2025
