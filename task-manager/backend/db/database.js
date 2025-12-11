const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const dbDir = path.join(__dirname, '../data');
const dbFile = path.join(dbDir, 'db.json');

// Ensure data directory exists
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Initialize database structure
const defaultDb = {
  users: [],
  tasks: [],
  activityLogs: []
};

// Load or create database
function loadDb() {
  if (fs.existsSync(dbFile)) {
    try {
      return JSON.parse(fs.readFileSync(dbFile, 'utf8'));
    } catch (e) {
      return defaultDb;
    }
  }
  return defaultDb;
}

// Save database
function saveDb(data) {
  fs.writeFileSync(dbFile, JSON.stringify(data, null, 2), 'utf8');
}

// Initialize database
let db = loadDb();
if (db.users === undefined) db.users = [];
if (db.tasks === undefined) db.tasks = [];
if (db.activityLogs === undefined) db.activityLogs = [];
saveDb(db);

// User operations
const User = {
  create: (userData) => {
    const user = {
      id: uuidv4(),
      ...userData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db = loadDb();
    db.users.push(user);
    saveDb(db);
    return user;
  },

  findByEmail: (email) => {
    db = loadDb();
    return db.users.find(u => u.email === email);
  },

  findById: (id) => {
    db = loadDb();
    return db.users.find(u => u.id === id);
  },

  findAll: () => {
    db = loadDb();
    return db.users;
  }
};

// Task operations
const Task = {
  create: (taskData) => {
    const task = {
      id: uuidv4(),
      ...taskData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db = loadDb();
    db.tasks.push(task);
    saveDb(db);
    return task;
  },

  findById: (id) => {
    db = loadDb();
    return db.tasks.find(t => t.id === id);
  },

  findAll: (filters = {}) => {
    db = loadDb();
    let tasks = db.tasks;

    if (filters.createdBy) {
      tasks = tasks.filter(t => t.createdBy === filters.createdBy);
    }
    if (filters.assignedTo) {
      tasks = tasks.filter(t => t.assignedTo === filters.assignedTo);
    }
    if (filters.status) {
      tasks = tasks.filter(t => t.status === filters.status);
    }

    return tasks;
  },

  update: (id, updates) => {
    db = loadDb();
    const index = db.tasks.findIndex(t => t.id === id);
    if (index === -1) return null;

    db.tasks[index] = {
      ...db.tasks[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    saveDb(db);
    return db.tasks[index];
  },

  delete: (id) => {
    db = loadDb();
    const index = db.tasks.findIndex(t => t.id === id);
    if (index === -1) return false;

    db.tasks.splice(index, 1);
    saveDb(db);
    return true;
  }
};

// Activity Log operations
const ActivityLog = {
  create: (logData) => {
    const log = {
      id: uuidv4(),
      ...logData,
      createdAt: new Date().toISOString()
    };
    db = loadDb();
    db.activityLogs.push(log);
    saveDb(db);
    return log;
  },

  findByTaskId: (taskId, limit = 10, offset = 0) => {
    db = loadDb();
    const logs = db.activityLogs.filter(l => l.taskId === taskId);
    return {
      rows: logs.slice(offset, offset + limit),
      count: logs.length
    };
  },

  findAll: (limit = 10, offset = 0) => {
    db = loadDb();
    return {
      rows: db.activityLogs.slice(offset, offset + limit),
      count: db.activityLogs.length
    };
  }
};

module.exports = {
  User,
  Task,
  ActivityLog,
  loadDb,
  saveDb
};
