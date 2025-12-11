const sequelize = require('../config/database');
const User = require('./User');
const Task = require('./Task');
const ActivityLog = require('./ActivityLog');

User.hasMany(Task, { foreignKey: 'createdBy', as: 'createdTasks' });
User.hasMany(Task, { foreignKey: 'assignedTo', as: 'assignedTasks' });
Task.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });
Task.belongsTo(User, { foreignKey: 'assignedTo', as: 'assignee' });

User.hasMany(ActivityLog, { foreignKey: 'userId' });
Task.hasMany(ActivityLog, { foreignKey: 'taskId' });
ActivityLog.belongsTo(User, { foreignKey: 'userId' });
ActivityLog.belongsTo(Task, { foreignKey: 'taskId' });

module.exports = {
  sequelize,
  User,
  Task,
  ActivityLog,
};
