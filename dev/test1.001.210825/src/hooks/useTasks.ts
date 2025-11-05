import { useState, useEffect } from 'react';
import { Task } from '../types';
import { subscribeToTasks, addTask, updateTask, deleteTask } from '../services/tasks';
import { useAuth } from '../contexts/AuthContext'; // Adjust path as needed

export function useTasks() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setTasks([]);
      setLoading(false);
      return;
    }

    try {
      // FIX: Add proper type annotation for callback parameter
      const unsubscribe = subscribeToTasks(user.id, (newTasks: Task[]) => {
        setTasks(newTasks);
        setLoading(false);
      });

      return () => unsubscribe();
    } catch (error) {
      console.error('Error subscribing to tasks:', error);
      setError('Failed to load tasks');
      setLoading(false);
    }
  }, [user]);

  const createNewTask = async (taskData: Omit<Task, 'id'>) => {
    try {
      return await addTask(taskData);
    } catch (error) {
      console.error('Error creating task:', error);
      throw error;
    }
  };

  const updateExistingTask = async (id: string, updates: Partial<Task>) => {
    try {
      await updateTask(id, updates);
    } catch (error) {
      console.error('Error updating task:', error);
      throw error;
    }
  };

  const deleteExistingTask = async (id: string) => {
    try {
      await deleteTask(id);
    } catch (error) {
      console.error('Error deleting task:', error);
      throw error;
    }
  };

  return {
    tasks,
    loading,
    error,
    createTask: createNewTask,
    updateTask: updateExistingTask,
    deleteTask: deleteExistingTask,
  };
}
