# Collaborative Task Manager

A full-stack web application for managing tasks collaboratively with role-based access control, real-time updates, and activity logging.

## Features

### Frontend (React.js & Tailwind CSS)
- **Authentication**: JWT-based signup/login with session management
- **Dashboard**: View assigned and created tasks with filtering
- **Task Management**: Create, edit, delete, and update task status
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Mobile-friendly UI with modern styling
- **Real-time Updates**: WebSocket integration for live task updates
- **Role-based UI**: Different features for managers and users

### Backend (Node.js & Express)
- **RESTful API**: Complete CRUD operations for tasks
- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Role-Based Access Control (RBAC)**:
  - **Manager**: Create, assign, and edit tasks
  - **User**: View and update status of assigned tasks
  - **Admin**: Full access to all operations
- **Activity Logging**: Track all task changes with detailed logs
- **Rate Limiting**: Prevent spam with configurable rate limits
- **WebSocket Support**: Real-time task updates via Socket.io
- **Pagination**: Efficient task list retrieval with pagination

### Database (PostgreSQL)
- **Users**: User accounts with roles
- **Tasks**: Task management with status and priority
- **Activity Logs**: Audit trail for all task changes

## Project Structure

```
task-manager/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Task.js
│   │   ├── ActivityLog.js
│   │   └── index.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── rateLimiter.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── tasks.js
│   │   └── users.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── TaskCard.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── CreateTask.jsx
    │   │   └── EditTask.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── store/
    │   │   ├── authStore.js
    │   │   └── taskStore.js
    │   ├── App.jsx
    │   ├── index.jsx
    │   ├── index.css
    │   └── .env.example
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── package.json
    └── .env.example
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create PostgreSQL database**
   ```sql
   CREATE DATABASE task_manager;
   ```

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your PostgreSQL credentials:
   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=task_manager
   DB_USER=postgres
   DB_PASSWORD=your_password
   JWT_SECRET=your_jwt_secret_key_change_this
   PORT=5000
   NODE_ENV=development
   ```

5. **Start the backend server**
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` if needed:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start the development server**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create a new account
- `POST /api/auth/login` - Login to account

### Tasks
- `GET /api/tasks` - Get all tasks (with pagination)
- `GET /api/tasks/:id` - Get task details
- `POST /api/tasks` - Create new task (Manager/Admin only)
- `PATCH /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task (Manager/Admin only)

### Users
- `GET /api/users/profile` - Get current user profile
- `GET /api/users` - Get all users (Manager/Admin only)

## Usage

### For Users
1. Sign up with your email and password
2. View your assigned tasks on the dashboard
3. Update task status (Pending → In Progress → Completed)
4. Filter tasks by status and priority

### For Managers
1. Sign up as a manager
2. Create new tasks and assign them to users
3. Edit and delete tasks
4. View all tasks and activity logs
5. Monitor team progress

## Features in Detail

### Authentication
- Secure JWT-based authentication
- Password hashing with bcrypt
- Token expiration (24 hours)
- Rate limiting on login attempts (5 attempts per 15 minutes)

### Task Management
- Create tasks with title, description, priority, and due date
- Assign tasks to team members
- Update task status through intuitive UI
- Delete tasks (managers only)
- View task activity history

### Dark Mode
- Toggle dark mode from the dashboard
- Persistent preference saved to localStorage
- Smooth transitions between themes

### Real-time Updates
- WebSocket connection for live task updates
- Automatic UI refresh when tasks change
- Broadcast updates to all connected clients

### Activity Logging
- Track all task changes (create, update, delete)
- Store detailed change history
- View who made changes and when

## Bonus Features Implemented

✅ **Real-time Task Updates**: WebSocket integration with Socket.io
✅ **Pagination**: Task lists support pagination for better performance
✅ **Rate Limiting**: API endpoints protected with rate limiting
✅ **Dark Mode**: Full dark mode support with persistent preferences
✅ **Activity Logs**: Complete audit trail for all task changes
✅ **RBAC**: Comprehensive role-based access control

## Testing

### Test Accounts
You can create test accounts during signup with different roles:
- **User Role**: Can only view and update status of assigned tasks
- **Manager Role**: Can create, assign, and manage all tasks
- **Admin Role**: Full system access

### Sample Workflow
1. Create a manager account
2. Create a user account
3. Login as manager and create tasks
4. Assign tasks to the user
5. Login as user and update task status
6. View activity logs for all changes

## Security Considerations

- Passwords are hashed using bcrypt
- JWT tokens are used for stateless authentication
- Rate limiting prevents brute force attacks
- CORS is configured for secure cross-origin requests
- Input validation on all API endpoints
- Role-based access control on protected routes

## Performance Optimizations

- Pagination for task lists (default 10 items per page)
- Efficient database queries with proper indexing
- WebSocket for real-time updates without polling
- Zustand for lightweight state management
- Tailwind CSS for optimized styling

## Troubleshooting

### Backend won't start
- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Verify port 5000 is not in use

### Frontend won't connect to API
- Ensure backend is running on port 5000
- Check `REACT_APP_API_URL` in frontend `.env`
- Clear browser cache and reload

### Database connection errors
- Verify PostgreSQL is installed and running
- Check database name and credentials
- Ensure database exists: `CREATE DATABASE task_manager;`

## Future Enhancements

- Drag-and-drop task status updates
- Task comments and attachments
- Email notifications
- Task templates
- Advanced filtering and search
- Task dependencies and subtasks
- Team collaboration features
- Export task reports

## License

MIT License - feel free to use this project for learning and development.
