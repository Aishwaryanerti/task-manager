# ⚡ Quick Start - Run in 2 Minutes

## Prerequisites
- **Node.js** installed (v14+) - Download from https://nodejs.org/

That's it! No database installation needed.

## Step 1: Install Dependencies (One-time)

```bash
cd C:\Users\91808\Desktop\web\task-manager\backend
npm install
```

Wait for it to finish, then:

```bash
cd ..\frontend
npm install
```

## Step 2: Create .env Files

**Backend .env:**
```bash
cd ..\backend
copy .env.example .env
```

**Frontend .env:**
```bash
cd ..\frontend
copy .env.example .env
```

## Step 3: Start the Application

Open **two separate PowerShell windows**:

### Window 1 - Backend:
```bash
cd C:\Users\91808\Desktop\web\task-manager\backend
npm run dev
```

You should see:
```
✅ Server running on port 5000
📁 Database: ...
```

### Window 2 - Frontend:
```bash
cd C:\Users\91808\Desktop\web\task-manager\frontend
npm start
```

The app opens automatically at: **http://localhost:3000**

## Test It

1. **Sign up** with any email/password
2. **Create tasks** (if you select Manager role)
3. **Assign tasks** to other users
4. **Update task status**
5. **View activity logs**

## Features

✅ User authentication (signup/login)
✅ Role-based access (Manager/User)
✅ Create, edit, delete tasks
✅ Assign tasks to users
✅ Task status tracking
✅ Activity logs
✅ Dark mode toggle
✅ Real-time updates

## Troubleshooting

**`npm: command not found`**
- Node.js not installed
- Download from https://nodejs.org/

**`npm install` fails**
- Delete `node_modules` folder
- Run `npm install` again

**Port already in use**
- Edit `backend\.env` and change `PORT=5000` to another port
- Or close the app using that port

**Database not created**
- It auto-creates on first run
- Look for `backend/data/db.json` after starting

## Stop the App

Press `Ctrl + C` in each terminal.

---

**That's it! You're ready to go.** 🚀
