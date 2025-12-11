# Simple Setup & Run Guide (SQLite Version)

## Requirements
- **Node.js** (v14+) - Download from https://nodejs.org/

That's it! No database installation needed.

## Setup (One-time)

### 1. Backend Setup
```bash
cd C:\Users\91808\Desktop\web\task-manager\backend
npm install
copy .env.example .env
```

### 2. Frontend Setup
```bash
cd C:\Users\91808\Desktop\web\task-manager\frontend
npm install
copy .env.example .env
```

## Run the Application

Open **two separate terminal windows** and run these commands:

### Terminal 1 - Start Backend
```bash
cd C:\Users\91808\Desktop\web\task-manager\backend
npm run dev
```

You should see:
```
Server running on port 5000
Database synchronized
```

### Terminal 2 - Start Frontend
```bash
cd C:\Users\91808\Desktop\web\task-manager\frontend
npm start
```

The app will open automatically at: **http://localhost:3000**

## Test Accounts

Create new accounts or use these test credentials:

- **Manager Account:**
  - Email: `manager@example.com`
  - Password: `password123`
  - Role: Manager

- **User Account:**
  - Email: `user@example.com`
  - Password: `password123`
  - Role: User

## Features

✅ User authentication (signup/login)
✅ Role-based access control (Manager/User)
✅ Create, edit, delete tasks
✅ Assign tasks to users
✅ Task status tracking
✅ Activity logs
✅ Dark mode toggle
✅ Real-time updates

## Troubleshooting

### `npm: command not found`
- Node.js is not installed
- Download from https://nodejs.org/
- Restart your terminal after installation

### `npm install` fails
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

### Port 5000 or 3000 already in use
- Change the port in `backend\.env` or `frontend\src\services\api.js`
- Or close the application using that port

### Database file not created
- It will be created automatically on first run
- Look for `backend/task_manager.db` after starting the backend

## Stop the Application

Press `Ctrl + C` in each terminal to stop the servers.

## Next Steps

1. Sign up with a new account
2. Create a task (if Manager role)
3. Assign tasks to users
4. Update task status
5. View activity logs
