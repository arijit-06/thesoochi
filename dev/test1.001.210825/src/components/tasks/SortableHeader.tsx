import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { SortOption } from '../../types';
import styles from './tasks.module.css';

interface SortableHeaderProps {
  sortBy: SortOption;
  onSortChange: (field: SortOption, ascending: boolean) => void;
}

const SortableHeader: React.FC<SortableHeaderProps> = ({ sortBy, onSortChange }) => {
  const [ascending, setAscending] = React.useState(false);

  const handleSort = (field: SortOption) => {
    const newAscending = sortBy === field ? !ascending : false;
    setAscending(newAscending);
    onSortChange(field, newAscending);
  };

  const sortFields = [
    { key: 'deadline', label: 'Due Date' },
    { key: 'importance', label: 'Priority' },
    { key: 'urgency', label: 'Urgency' },
  ] as const;

  return (
    <div className={styles.sortHeader}>
      {sortFields.map((field) => (
        <button
          key={field.key}
          onClick={() => handleSort(field.key)}
          className={`${styles.sortField} ${
            sortBy === field.key ? styles.active : ''
          }`}
        >
          <span className={styles.fieldLabel}>{field.label}</span>
          <span className={styles.sortIcon}>
            {sortBy === field.key ? (
              ascending ? <ChevronUp size={16} /> : <ChevronDown size={16} />
            ) : (
              <ChevronDown size={16} style={{ opacity: 0.5 }} />
            )}
          </span>
        </button>
      ))}
    </div>
  );
};

export default SortableHeader;
