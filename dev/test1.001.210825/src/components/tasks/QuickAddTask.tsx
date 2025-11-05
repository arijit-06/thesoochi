import React, { useState, useRef } from 'react';
import { Calendar, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs, { Dayjs } from 'dayjs';
import { useMobile } from '../../hooks/useResponsive';
import styles from './tasks.module.css';

interface QuickAddTaskProps {
  onAddTask: (task: { title: string; dueDate?: string }) => Promise<void>;
}

const QuickAddTask: React.FC<QuickAddTaskProps> = ({ onAddTask }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState<Dayjs | null>(null);
  const [loading, setLoading] = useState(false);
  const isMobile = useMobile();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading && title.trim()) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    if (!title.trim()) return;

    setLoading(true);
    try {
      await onAddTask({
        title: title.trim(),
        dueDate: dueDate?.format('YYYY-MM-DD'),
      });
      
      setTitle('');
      setDueDate(null);
      setIsOpen(false);
      
    } catch (error) {
      console.error('Error adding task:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setTitle('');
    setDueDate(null);
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <div className={styles.quickAdd}>
        <motion.button
          whileHover={!isMobile ? { scale: 1.02 } : {}}
          whileTap={{ scale: 0.98 }}
          className={styles.quickAddButton}
          onClick={() => setIsOpen(true)}
        >
          <Plus size={isMobile ? 20 : 16} />
          <span>{isMobile ? "Add task" : "Add a task"}</span>
        </motion.button>
      </div>
    );
  }

  return (
    <div className={styles.quickAdd}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className={styles.quickAddForm}
      >
        <input
          type="text"
          className={styles.quickAddInput}
          placeholder={isMobile ? "Task title..." : "What needs to be done?"}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          autoFocus={!isMobile} // Prevent auto-focus on mobile to avoid keyboard popup
          autoComplete="off"
          autoCapitalize="sentences"
          autoCorrect="on"
        />

        <div className={styles.quickAddOptions}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              label={isMobile ? "Due Date" : "Due Date (Optional)"}
              value={dueDate}
              onChange={(newValue) => setDueDate(newValue)}
              slotProps={{
                textField: {
                  size: isMobile ? 'medium' : 'small',
                  variant: 'outlined',
                  className: styles.datePickerField,
                  inputProps: {
                    style: { fontSize: isMobile ? '16px' : '14px' }
                  }
                },
                actionBar: {
                  actions: ['clear', 'today'],
                },
              }}
            />
          </LocalizationProvider>
        </div>

        {/* LEFT-ALIGNED BUTTONS */}
        <div className={styles.quickAddActions}>
          <button
            className={styles.glassyButton}
            onClick={handleSubmit}
            disabled={loading || !title.trim()}
          >
            {loading ? (isMobile ? 'Adding...' : 'Adding...') : (isMobile ? 'Add Task' : 'Add')}
          </button>
          <button
            className={styles.glassyButton}
            onClick={handleCancel}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default QuickAddTask;
