import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Edit2, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import useAuthStore from '../store/authStore';
import useTaskStore from '../store/taskStore';
import { taskAPI } from '../services/api';

export default function TaskCard({ task, onRefresh }) {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const updateTask = useTaskStore((state) => state.updateTask);
  const removeTask = useTaskStore((state) => state.removeTask);
  const [loading, setLoading] = useState(false);

  const isCreator = task.createdBy === user?.id;
  const isAssignee = task.assignedTo === user?.id;
  const isManager = user?.role === 'manager' || user?.role === 'admin';

  const canEdit = isCreator || isManager;
  const canDelete = isCreator || isManager;
  const canUpdateStatus = isAssignee || isCreator || isManager;

  const priorityColors = {
    low: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
    medium: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
    high: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
  };

  const statusIcons = {
    pending: Clock,
    'in-progress': AlertCircle,
    completed: CheckCircle,
  };

  const StatusIcon = statusIcons[task.status] || Clock;

  const handleStatusChange = async (newStatus) => {
    setLoading(true);
    try {
      await taskAPI.updateTask(task.id, { status: newStatus });
      updateTask(task.id, { status: newStatus });
      onRefresh();
    } catch (error) {
      console.error('Failed to update task status:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setLoading(true);
      try {
        await taskAPI.deleteTask(task.id);
        removeTask(task.id);
        onRefresh();
      } catch (error) {
        console.error('Failed to delete task:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {task.title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
            {task.description || 'No description'}
          </p>
        </div>
        <div className="flex gap-2 ml-4">
          {canEdit && (
            <button
              onClick={() => navigate(`/tasks/${task.id}/edit`)}
              className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-700 rounded-lg"
              title="Edit task"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          )}
          {canDelete && (
            <button
              onClick={handleDelete}
              disabled={loading}
              className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-gray-700 rounded-lg disabled:opacity-50"
              title="Delete task"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
          {task.status}
        </span>
      </div>

      {task.dueDate && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
          Due: {new Date(task.dueDate).toLocaleDateString()}
        </p>
      )}

      {task.assignee && (
        <p className="text-xs text-gray-600 dark:text-gray-400 mb-4">
          Assigned to: {task.assignee.name}
        </p>
      )}

      {canUpdateStatus && task.status !== 'completed' && (
        <div className="flex gap-2 mt-4">
          {task.status === 'pending' && (
            <button
              onClick={() => handleStatusChange('in-progress')}
              disabled={loading}
              className="flex-1 bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 text-white text-sm font-medium py-2 rounded-lg transition"
            >
              Start
            </button>
          )}
          {task.status === 'in-progress' && (
            <button
              onClick={() => handleStatusChange('completed')}
              disabled={loading}
              className="flex-1 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white text-sm font-medium py-2 rounded-lg transition"
            >
              Complete
            </button>
          )}
        </div>
      )}

      {task.status === 'completed' && (
        <div className="flex items-center gap-2 text-green-600 dark:text-green-400 text-sm font-medium">
          <CheckCircle className="w-4 h-4" />
          Completed
        </div>
      )}
    </div>
  );
}
