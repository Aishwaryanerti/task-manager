const express = require('express');
const { Op } = require('sequelize');
const { body, validationResult } = require('express-validator');
const { Task, ActivityLog, User } = require('../models');
const { authenticateToken, authorizeRole } = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken);

router.post('/', [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').optional(),
  body('priority').isIn(['low', 'medium', 'high']).optional(),
  body('dueDate').optional().isISO8601(),
  body('assignedTo').optional().isUUID(),
], authorizeRole('manager', 'admin'), async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { title, description, priority, dueDate, assignedTo } = req.body;

    const task = await Task.create({
      title,
      description,
      priority: priority || 'medium',
      dueDate,
      createdBy: req.user.id,
      assignedTo,
    });

    await ActivityLog.create({
      taskId: task.id,
      userId: req.user.id,
      action: 'created',
      changes: { title, description, priority, assignedTo },
    });

    res.status(201).json({
      message: 'Task created successfully',
      task,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, status, priority } = req.query;
    const offset = (page - 1) * limit;

    const where = {
      [Op.or]: [
        { assignedTo: req.user.id },
        { createdBy: req.user.id },
      ],
    };

    if (status) where.status = status;
    if (priority) where.priority = priority;

    const { count, rows } = await Task.findAndCountAll({
      where,
      include: [
        { model: User, as: 'creator', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'assignee', attributes: ['id', 'name', 'email'] },
      ],
      offset,
      limit: parseInt(limit),
      order: [['createdAt', 'DESC']],
    });

    res.json({
      tasks: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id, {
      include: [
        { model: User, as: 'creator', attributes: ['id', 'name', 'email'] },
        { model: User, as: 'assignee', attributes: ['id', 'name', 'email'] },
        { model: ActivityLog, include: [{ model: User, attributes: ['id', 'name'] }] },
      ],
    });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const isCreator = task.createdBy === req.user.id;
    const isAssignee = task.assignedTo === req.user.id;
    const isManager = req.user.role === 'manager' || req.user.role === 'admin';

    if (!isCreator && !isAssignee && !isManager) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.patch('/:id', [
  body('title').optional(),
  body('description').optional(),
  body('status').optional().isIn(['pending', 'in-progress', 'completed']),
  body('priority').optional().isIn(['low', 'medium', 'high']),
  body('dueDate').optional().isISO8601(),
  body('assignedTo').optional().isUUID(),
], async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const isCreator = task.createdBy === req.user.id;
    const isAssignee = task.assignedTo === req.user.id;
    const isManager = req.user.role === 'manager' || req.user.role === 'admin';

    if (isAssignee && !['status'].some(key => key in req.body)) {
      return res.status(403).json({ error: 'Users can only update task status' });
    }

    if (!isCreator && !isManager && !isAssignee) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    const oldValues = task.toJSON();
    const updates = req.body;

    await task.update(updates);

    const changes = {};
    Object.keys(updates).forEach(key => {
      if (oldValues[key] !== updates[key]) {
        changes[key] = { old: oldValues[key], new: updates[key] };
      }
    });

    await ActivityLog.create({
      taskId: task.id,
      userId: req.user.id,
      action: 'updated',
      changes,
    });

    res.json({
      message: 'Task updated successfully',
      task,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', authorizeRole('manager', 'admin'), async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    if (task.createdBy !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    await ActivityLog.create({
      taskId: task.id,
      userId: req.user.id,
      action: 'deleted',
      changes: task.toJSON(),
    });

    await task.destroy();

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
