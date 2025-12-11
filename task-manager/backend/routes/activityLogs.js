const express = require('express');
const { ActivityLog, Task } = require('../models');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken);

router.get('/task/:taskId', async (req, res) => {
  try {
    const { taskId } = req.params;
    const { page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    const task = await Task.findByPk(taskId);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const isCreator = task.createdBy === req.user.id;
    const isAssignee = task.assignedTo === req.user.id;
    const isManager = req.user.role === 'manager' || req.user.role === 'admin';

    if (!isCreator && !isAssignee && !isManager) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    const { count, rows } = await ActivityLog.findAndCountAll({
      where: { taskId },
      include: [{ model: require('../models').User, attributes: ['id', 'name', 'email'] }],
      offset,
      limit: parseInt(limit),
      order: [['createdAt', 'DESC']],
    });

    res.json({
      logs: rows,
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

module.exports = router;
