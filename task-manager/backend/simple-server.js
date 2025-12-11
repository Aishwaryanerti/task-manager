const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Database file
const dataDir = path.join(__dirname, 'data');
const dbFile = path.join(dataDir, 'db.json');

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Load database
function loadDb() {
  if (fs.existsSync(dbFile)) {
    try {
      const data = JSON.parse(fs.readFileSync(dbFile, 'utf8'));
      return {
        users: data.users || [],
        tasks: data.tasks || [],
        logs: data.logs || []
      };
    } catch (e) {
      console.error('Database parse error:', e);
      return { users: [], tasks: [], logs: [] };
    }
  }
  return { users: [], tasks: [], logs: [] };
}

// Save database
function saveDb(data) {
  fs.writeFileSync(dbFile, JSON.stringify(data, null, 2), 'utf8');
}

let db = loadDb();

// Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'No token provided' });

  jwt.verify(token, process.env.JWT_SECRET || 'secret', (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};

// Auth Routes
app.post('/api/auth/signup', (req, res) => {
  const { name, email, password, role } = req.body;

  db = loadDb();
  if (db.users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already exists' });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);
  const user = {
    id: uuidv4(),
    name,
    email,
    password: hashedPassword,
    role: role || 'user',
    createdAt: new Date().toISOString()
  };

  db.users.push(user);
  saveDb(db);

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'secret');
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  db = loadDb();
  const user = db.users.find(u => u.email === email);

  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'secret');
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

// User Routes
app.get('/api/users/me', authenticateToken, (req, res) => {
  db = loadDb();
  const user = db.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
});

app.get('/api/users', authenticateToken, (req, res) => {
  db = loadDb();
  const users = db.users.map(u => ({ id: u.id, name: u.name, email: u.email, role: u.role }));
  res.json(users);
});

// Task Routes
app.get('/api/tasks', authenticateToken, (req, res) => {
  try {
    db = loadDb();
    const tasks = (db.tasks || []).filter(t => t.assignedTo === req.user.id || t.createdBy === req.user.id);
    res.json(tasks);
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ error: 'Failed to fetch tasks', details: error.message });
  }
});

app.post('/api/tasks', authenticateToken, (req, res) => {
  try {
    const { title, description, priority, dueDate, assignedTo } = req.body;

    if (!title) return res.status(400).json({ error: 'Title is required' });

    db = loadDb();
    const task = {
      id: uuidv4(),
      title,
      description,
      status: 'pending',
      priority: priority || 'medium',
      dueDate,
      createdBy: req.user.id,
      assignedTo: assignedTo || req.user.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    db.tasks.push(task);
    db.logs = db.logs || [];
    db.logs.push({
      id: uuidv4(),
      taskId: task.id,
      userId: req.user.id,
      action: 'created',
      changes: { title, description },
      createdAt: new Date().toISOString()
    });
    saveDb(db);

    res.status(201).json(task);
  } catch (error) {
    console.error('Task creation error:', error);
    res.status(500).json({ error: 'Failed to create task', details: error.message });
  }
});

app.put('/api/tasks/:id', authenticateToken, (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    db = loadDb();
    const taskIndex = (db.tasks || []).findIndex(t => t.id === id);

    if (taskIndex === -1) return res.status(404).json({ error: 'Task not found' });

    const task = db.tasks[taskIndex];
    if (task.createdBy !== req.user.id && task.assignedTo !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    db.tasks[taskIndex] = { ...task, ...updates, updatedAt: new Date().toISOString() };
    db.logs = db.logs || [];
    db.logs.push({
      id: uuidv4(),
      taskId: id,
      userId: req.user.id,
      action: 'updated',
      changes: updates,
      createdAt: new Date().toISOString()
    });
    saveDb(db);

    res.json(db.tasks[taskIndex]);
  } catch (error) {
    console.error('Task update error:', error);
    res.status(500).json({ error: 'Failed to update task', details: error.message });
  }
});

app.delete('/api/tasks/:id', authenticateToken, (req, res) => {
  try {
    const { id } = req.params;

    db = loadDb();
    const taskIndex = (db.tasks || []).findIndex(t => t.id === id);

    if (taskIndex === -1) return res.status(404).json({ error: 'Task not found' });

    const task = db.tasks[taskIndex];
    if (task.createdBy !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    db.tasks.splice(taskIndex, 1);
    db.logs = db.logs || [];
    db.logs.push({
      id: uuidv4(),
      taskId: id,
      userId: req.user.id,
      action: 'deleted',
      changes: {},
      createdAt: new Date().toISOString()
    });
    saveDb(db);

    res.json({ message: 'Task deleted' });
  } catch (error) {
    console.error('Task delete error:', error);
    res.status(500).json({ error: 'Failed to delete task', details: error.message });
  }
});

// Activity Logs
app.get('/api/activity-logs/:taskId', authenticateToken, (req, res) => {
  try {
    const { taskId } = req.params;
    const limit = parseInt(req.query.limit) || 10;
    const offset = parseInt(req.query.offset) || 0;

    db = loadDb();
    const logs = (db.logs || []).filter(l => l.taskId === taskId);
    res.json({
      rows: logs.slice(offset, offset + limit),
      count: logs.length
    });
  } catch (error) {
    console.error('Activity logs error:', error);
    res.status(500).json({ error: 'Failed to fetch activity logs', details: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`📁 Database: ${dbFile}`);
});
