# Quick Start Guide

Get the Collaborative Task Manager up and running in minutes.

## Option 1: Docker (Recommended)

### Prerequisites
- Docker and Docker Compose installed

### Steps
1. Navigate to project root:
   ```bash
   cd task-manager
   ```

2. Start all services:
   ```bash
   docker-compose up --build
   ```

3. Wait for services to start (2-3 minutes)

4. Open browser and navigate to:
   ```
   http://localhost:3000
   ```

5. Create an account and start managing tasks!

### Stopping Services
```bash
docker-compose down
```

### Viewing Logs
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
```

## Option 2: Manual Setup

### Prerequisites
- Node.js v14+ and npm
- PostgreSQL v12+

### Backend Setup

1. **Install PostgreSQL** (if not already installed)
   - Windows: Download from https://www.postgresql.org/download/windows/
   - macOS: `brew install postgresql`
   - Linux: `sudo apt-get install postgresql`

2. **Create database**
   ```bash
   psql -U postgres
   CREATE DATABASE task_manager;
   \q
   ```

3. **Setup backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   ```

4. **Configure .env**
   Edit `backend/.env`:
   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=task_manager
   DB_USER=postgres
   DB_PASSWORD=your_password
   JWT_SECRET=your_secret_key_here
   PORT=5000
   NODE_ENV=development
   ```

5. **Start backend**
   ```bash
   npm run dev
   ```
   Backend will run on `http://localhost:5000`

### Frontend Setup (New Terminal)

1. **Setup frontend**
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   ```

2. **Start frontend**
   ```bash
   npm start
   ```
   Frontend will open at `http://localhost:3000`

## First Steps

### Create Test Accounts

#### Manager Account
1. Click "Sign up"
2. Fill in:
   - Name: Manager User
   - Email: manager@example.com
   - Password: password123
   - Role: Manager
3. Click "Sign Up"

#### User Account
1. Click "Sign up"
2. Fill in:
   - Name: Regular User
   - Email: user@example.com
   - Password: password123
   - Role: User
3. Click "Sign Up"

### Create Your First Task

1. Login as manager
2. Click "New Task" button
3. Fill in task details:
   - Title: "Welcome Task"
   - Description: "This is my first task"
   - Priority: Medium
   - Due Date: Tomorrow
   - Assign To: Regular User
4. Click "Create Task"

### Update Task Status

1. Login as the assigned user
2. Find the task in "Assigned" section
3. Click "Start" to mark as in-progress
4. Click "Complete" to mark as completed

## Common Commands

### Backend
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start

# View logs
npm run logs
```

### Frontend
```bash
# Development mode
npm start

# Build for production
npm run build

# Run tests
npm test
```

## Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
# Windows
netstat -ano | findstr :5000

# macOS/Linux
lsof -i :5000

# Kill process on port 5000
# Windows
taskkill /PID <PID> /F

# macOS/Linux
kill -9 <PID>
```

### Database connection error
```bash
# Check if PostgreSQL is running
# Windows
pg_isready -h localhost -p 5432

# macOS/Linux
pg_isready -h localhost -p 5432

# Start PostgreSQL if not running
# macOS
brew services start postgresql

# Linux
sudo systemctl start postgresql
```

### Frontend won't connect to API
1. Ensure backend is running on port 5000
2. Check `REACT_APP_API_URL` in `frontend/.env`
3. Clear browser cache: Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac)
4. Restart frontend: Stop and run `npm start` again

### Port already in use
```bash
# Change port in backend/.env
PORT=5001

# Change port in frontend (create .env)
PORT=3001
```

## Features to Try

### Dark Mode
- Click the moon/sun icon in the top right
- Your preference is saved automatically

### Task Filtering
- Click "All Tasks", "Assigned", or "Created" buttons
- Filter by status and priority

### Activity Logging
- Click on a task to view its history
- See who made changes and when

### Real-time Updates
- Open app in two browser tabs
- Create/update a task in one tab
- See updates appear in the other tab automatically

## Next Steps

1. **Explore the Dashboard**
   - View all your tasks
   - Filter by status and priority
   - See task assignments

2. **Create More Tasks**
   - Practice creating tasks with different priorities
   - Assign tasks to team members
   - Set due dates

3. **Manage Task Status**
   - Update task progress
   - Mark tasks as complete
   - Track team productivity

4. **Review Activity Logs**
   - See task change history
   - Monitor team activity
   - Audit task modifications

## Getting Help

### Check Documentation
- `README.md` - Full project documentation
- `DEPLOYMENT.md` - Deployment instructions
- `TESTING.md` - Testing guide

### Common Issues
See TESTING.md for troubleshooting guide

### Report Issues
Include:
1. Steps to reproduce
2. Expected vs actual behavior
3. Error messages (if any)
4. Browser and OS information

## What's Next?

After getting comfortable with the app:
1. Deploy to production (see DEPLOYMENT.md)
2. Add more team members
3. Integrate with other tools
4. Customize workflows
5. Setup automated backups

## Support

For issues or questions:
1. Check the documentation
2. Review the testing guide
3. Check browser console for errors
4. Review backend logs

Happy task managing! 🚀
