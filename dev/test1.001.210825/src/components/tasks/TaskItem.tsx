import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Circle, AlertCircle, Edit2, Trash2 } from 'lucide-react';
import { Task } from '../../types';
import { updateTask, deleteTask } from '../../services/tasks';
import { getTaskPriorityColor, formatTimeLeft } from '../../utils/taskUtils';
import { toast } from 'react-hot-toast';
import { useMobile } from '../../hooks/useResponsive';
import TaskForm from './TaskForm';
import styles from './tasks.module.css';

interface TaskItemProps {
  task: Task;
  onUpdate?: (task: Task) => void;
  onDelete?: (taskId: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const isMobile = useMobile();

  const handleToggleComplete = async () => {
    try {
      const updatedTask = { ...task, completed: !task.completed };
      await updateTask(task.id, { completed: !task.completed });
      onUpdate?.(updatedTask);
      toast.success(task.completed ? 'Task unmarked' : 'Task completed!');
    } catch (error) {
      console.error('Error updating task:', error);
      toast.error('Failed to update task');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTask(task.id);
      onDelete?.(task.id);
      toast.success('Task deleted');
    } catch (error) {
      console.error('Error deleting task:', error);
      toast.error('Failed to delete task');
    }
  };

  const handleUpdate = (updatedTask: Task) => {
    onUpdate?.(updatedTask);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <TaskForm
        task={task}
        onSave={handleUpdate}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={styles.taskItem}
    >
      <button onClick={handleToggleComplete} className={styles.taskToggle}>
        {task.completed ? (
          <CheckCircle2 size={isMobile ? 24 : 20} className={styles.completedIcon} />
        ) : (
          <Circle size={isMobile ? 24 : 20} className={styles.incompleteIcon} />
        )}
      </button>

      <div className={styles.taskContent}>
        <div className={styles.taskHeader}>
          <h3 className={styles.taskTitle}>{task.title}</h3>
          
          {task.description && (
            <p className={styles.taskDescription}>{task.description}</p>
          )}
          
          <div className={styles.taskMeta}>
            <div className={styles.taskPriority}>
              {task.importance === 'high' && (
                <span className={styles.tag} style={{ color: 'var(--error)' }}>
                  High Priority
                </span>
              )}
              
              {task.urgency === 'urgent' && (
                <span className={styles.tag} style={{ color: 'var(--warning)' }}>
                  <AlertCircle size={isMobile ? 14 : 12} />
                  Urgent
                </span>
              )}
            </div>
            
            {task.deadline && (
              <div className={styles.taskDeadline}>
                <Calendar size={isMobile ? 16 : 14} />
                <span>{formatTimeLeft(task.deadline)}</span>
              </div>
            )}
          </div>
        </div>

        <div className={styles.taskActions}>
          <button 
            onClick={() => setIsEditing(true)} 
            className={styles.taskAction}
            aria-label="Edit task"
          >
            <Edit2 size={isMobile ? 20 : 16} />
            {isMobile && <span>Edit</span>}
          </button>
          <button 
            onClick={handleDelete} 
            className={styles.taskAction}
            aria-label="Delete task"
          >
            <Trash2 size={isMobile ? 20 : 16} />
            {isMobile && <span>Delete</span>}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskItem;
