import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Task, TaskFormData } from '../../types';
import { addTask, updateTask } from '../../services/tasks'; // Use addTask instead of createTask
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'react-hot-toast';
import styles from './tasks.module.css';

interface TaskFormProps {
  task?: Task;
  onSave: (task: Task) => void;
  onCancel: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ task, onSave, onCancel }) => {
  const { user } = useAuth();
  
  const { register, handleSubmit, formState: { errors } } = useForm<TaskFormData>({
    defaultValues: {
      title: task?.title || '',
      description: task?.description || '',
      importance: task?.importance || 'medium',
      urgency: task?.urgency || 'normal', // Fix: use 'normal' instead of 'medium'
      deadline: task?.deadline ? task.deadline.toISOString().split('T')[0] : '',
    }
  });

  const onSubmit = async (data: TaskFormData) => {
    try {
      const taskData = {
        title: data.title,
        description: data.description,
        importance: data.importance,
        urgency: data.urgency,
        deadline: data.deadline ? new Date(data.deadline) : undefined,
      };

      if (task) {
        // Update existing task
        await updateTask(task.id, taskData);
        onSave({ ...task, ...taskData });
        toast.success('Task updated successfully!');
      } else {
        // Create new task
        const newTask = await addTask({ // Use addTask instead of createTask
          ...taskData,
          userId: user?.id || 'anonymous',
          completed: false,
          createdAt: new Date(), // Add missing createdAt
        });
        onSave(newTask);
        toast.success('Task created successfully!');
      }
    } catch (error) {
      console.error('Error saving task:', error);
      toast.error('Failed to save task');
    }
  };

  return (
    <div className={styles.taskFormOverlay}>
      <div className={styles.taskForm}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Title</label>
              <input
                {...register('title', { required: 'Title is required' })}
                className={styles.formInput}
                placeholder="Task title..."
              />
              {errors.title && <span className={styles.formError}>{errors.title.message}</span>}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Description</label>
              <textarea
                {...register('description')}
                className={styles.formTextarea}
                placeholder="Task description..."
                rows={3}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Importance</label>
              <select {...register('importance')} className={styles.formSelect}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Urgency</label>
              <select {...register('urgency')} className={styles.formSelect}>
                <option value="flexible">Flexible</option>
                <option value="normal">Normal</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Deadline</label>
              <input
                {...register('deadline')}
                type="date"
                className={styles.formInput}
              />
            </div>
          </div>

          <div className={styles.quickAddActions}>
            <button
              className={styles.glassyButton}
              onClick={handleSubmit(onSubmit)}
              type="submit"
            >
              {task ? 'Update' : 'Add'}
            </button>
            <button
              className={styles.glassyButton}
              onClick={onCancel}
              type="button"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
