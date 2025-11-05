import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Task, FilterType, SortOption } from '../../types';
import { addTask, getTasks } from '../../services/tasks';
import QuickAddTask from './QuickAddTask';
import TaskItem from './TaskItem';
import SortableHeader from './SortableHeader';
import styles from './tasks.module.css';

interface TaskListProps {
  filter: FilterType;
  searchQuery: string;
  sortBy: SortOption;
  onSortChange: (field: SortOption, ascending: boolean) => void;
}

const TaskList: React.FC<TaskListProps> = ({ filter, searchQuery, sortBy, onSortChange }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  // Load tasks when component mounts
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const userTasks = await getTasks();
      setTasks(userTasks);
    } catch (error) {
      console.error('Error loading tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  // FIX: Correct function signature to match QuickAddTask prop type
  const handleAddTask = async (taskData: { title: string; dueDate?: string }): Promise<void> => {
    try {
      // Validate input
      if (!taskData.title || taskData.title.trim() === '') {
        console.error('❌ Task title is required');
        return;
      }
      
      console.log('📝 Creating task with data:', taskData);
      
      const newTask: Omit<Task, 'id'> = {
        title: taskData.title.trim(),
        description: '', // Always provide a string, even if empty
        completed: false,
        createdAt: new Date(),
        deadline: taskData.dueDate ? new Date(taskData.dueDate) : undefined,
        importance: 'medium',
        urgency: 'normal',
        userId: 'current-user-id', // Replace with actual authenticated user ID
      };

      const addedTask = await addTask(newTask);
      setTasks(prev => [addedTask, ...prev]);
      
      setShowSuccessMessage(true);
      setTimeout(() => setShowSuccessMessage(false), 2000);
      
    } catch (error) {
      console.error('❌ Error adding task:', error);
      // Show user-friendly error
      alert('Failed to add task. Please check your connection and try again.');
    }
  };

  // Filter and sort tasks
  const filteredTasks = tasks
    .filter(task => {
      if (searchQuery && !task.title.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      switch (filter) {
        case 'completed':
          return task.completed;
        case 'important':
          return task.importance === 'high';
        case 'urgent':
          return task.urgency === 'urgent';
        case 'today':
          return task.deadline && isToday(task.deadline);
        case 'upcoming':
          return task.deadline && isUpcoming(task.deadline);
        default:
          return true;
      }
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'deadline':
          if (!a.deadline && !b.deadline) return 0;
          if (!a.deadline) return 1;
          if (!b.deadline) return -1;
          return a.deadline.getTime() - b.deadline.getTime();
        case 'importance':
          const importanceOrder = { high: 3, medium: 2, low: 1 };
          return importanceOrder[b.importance] - importanceOrder[a.importance];
        case 'urgency':
          const urgencyOrder = { urgent: 3, normal: 2, flexible: 1 };
          return urgencyOrder[b.urgency] - urgencyOrder[a.urgency];
        default:
          return b.createdAt.getTime() - a.createdAt.getTime();
      }
    });

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isUpcoming = (date: Date) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return date >= tomorrow;
  };

  const handleToggle = (taskId: string) => {
    setTasks(prev => 
      prev.map(t => 
        t.id === taskId ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const handleDelete = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  return (
    <div className={styles.taskList}>
      {/* Success Toast */}
      <AnimatePresence>
        {showSuccessMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className={styles.successToast}
          >
            Task added successfully! ✅
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Add Task */}
      <QuickAddTask onAddTask={handleAddTask} />

      {/* Task List Header with Title and Sort Options */}
      <div className={styles.taskListHeader}>
        <div className={styles.taskHeaderLeft}>
          {filter === 'all' ? 'All Tasks' : 
           filter === 'completed' ? 'Completed' :
           filter === 'important' ? 'Important' :
           filter === 'urgent' ? 'Urgent' :
           filter === 'today' ? 'Today' :
           filter === 'upcoming' ? 'Upcoming' : 'All Tasks'}
          <span className={styles.taskCount}>({filteredTasks.length})</span>
        </div>
        <div className={styles.taskHeaderRight}>
          <span className={styles.headerLabel}>Due Date</span>
          <span className={styles.headerLabel}>Priority</span>
          <span className={styles.headerLabel}>Urgency</span>
        </div>
      </div>

      {/* Tasks Content */}
      {loading ? (
        <div className={styles.loadingSpinner}>
          <div className={styles.spinner} />
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className={styles.emptyState}>
          <p className={styles.emptyStateMessage}>No tasks yet.</p>
          <p>Add your first task above to get started!</p>
        </div>
      ) : (
        <motion.div layout className={styles.taskGrid}>
          <AnimatePresence>
            {filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onUpdate={(updatedTask) => {
                  setTasks(prev => 
                    prev.map(t => 
                      t.id === updatedTask.id ? updatedTask : t
                    )
                  );
                }}
                onDelete={handleDelete}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

export default TaskList;
