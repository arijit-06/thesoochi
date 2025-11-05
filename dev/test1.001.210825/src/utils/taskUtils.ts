import { Task, FilterType, SortOption } from '../types';

export function filterTasks(tasks: Task[], filter: FilterType, searchQuery?: string): Task[] {
  let filtered = tasks;

  // Apply search filter
  if (searchQuery && searchQuery.trim() !== '') {
    const lowerQuery = searchQuery.toLowerCase();
    filtered = filtered.filter(task => {
      const lowerTitle = task.title.toLowerCase();
      const lowerDescription = task.description?.toLowerCase() || '';
      return lowerTitle.includes(lowerQuery) || lowerDescription.includes(lowerQuery);
    });
  }

  // Apply category filter
  switch (filter) {
    case 'important':
      filtered = filtered.filter(task => task.importance === 'high');
      break;
    case 'urgent':
      filtered = filtered.filter(task => task.urgency === 'urgent'); // FIXED
      break;
    case 'completed':
      filtered = filtered.filter(task => task.completed);
      break;
    case 'today':
      filtered = filtered.filter(task => task.deadline && isToday(task.deadline));
      break;
    case 'upcoming':
      filtered = filtered.filter(task => task.deadline && isUpcoming(task.deadline));
      break;
    default:
      break;
  }

  return filtered;
}

export function sortTasks(tasks: Task[], sortBy: SortOption): Task[] {
  return [...tasks].sort((a, b) => {
    switch (sortBy) {
      case 'importance':
        const importanceOrder = { high: 3, medium: 2, low: 1 }; // FIXED ORDER
        return importanceOrder[b.importance] - importanceOrder[a.importance];
      case 'urgency':
        const urgencyOrder = { urgent: 3, normal: 2, flexible: 1 }; // FIXED ORDER
        return urgencyOrder[b.urgency] - urgencyOrder[a.urgency];
      case 'deadline':
        if (!a.deadline && !b.deadline) return 0;
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return a.deadline.getTime() - b.deadline.getTime();
      default:
        return b.createdAt.getTime() - a.createdAt.getTime();
    }
  });
}

export function getTaskPriorityColor(task: Task): string {
  if (task.importance === 'high') return 'var(--error)';
  if (task.urgency === 'urgent') return 'var(--warning)'; // FIXED
  if (task.importance === 'medium') return 'var(--primary-500)';
  
  return 'var(--gray-500)';
}

export function formatTimeLeft(deadline: Date): string {
  const now = new Date();
  const diff = deadline.getTime() - now.getTime();
  
  if (diff < 0) return 'Overdue';
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  
  if (days > 0) return `${days}d left`;
  if (hours > 0) return `${hours}h left`;
  
  return 'Due soon';
}

function isToday(date: Date): boolean {
  const today = new Date();
  return date.toDateString() === today.toDateString();
}

function isUpcoming(date: Date): boolean {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  return date >= tomorrow;
}
