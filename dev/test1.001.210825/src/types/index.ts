export interface Task {
  id: string;
  title: string;
  description?: string; // Add missing description field
  completed: boolean;
  createdAt: Date;
  deadline?: Date;
  importance: 'low' | 'medium' | 'high';
  urgency: 'urgent' | 'normal' | 'flexible'; // Fix urgency enum
  userId: string;
}

// Add missing ViewMode and other types
export type ViewMode = 'list' | 'calendar';
export type FilterType = 'all' | 'important' | 'urgent' | 'completed' | 'today' | 'upcoming';
export type SortOption = 'created' | 'deadline' | 'importance' | 'urgency';

// Add User interface for AuthContext
export interface User {
  id: string;
  email: string;
  displayName?: string;
  photoURL?: string;
}

// Form data interface
export interface TaskFormData {
  title: string;
  description?: string;
  importance: 'low' | 'medium' | 'high';
  urgency: 'urgent' | 'normal' | 'flexible';
  deadline?: string;
}
