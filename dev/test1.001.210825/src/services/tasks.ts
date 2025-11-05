import { db } from './firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy,
  onSnapshot,
  Timestamp 
} from 'firebase/firestore';
import { Task } from '../types';

export const addTask = async (task: Omit<Task, 'id'>): Promise<Task> => {
  try {
    console.log('📝 Adding task with data:', task);
    
    // CRITICAL: Ensure all data types are valid for Firestore
    const firestoreData = {
      title: String(task.title || ''),
      description: String(task.description || ''),
      completed: Boolean(task.completed || false),
      createdAt: Timestamp.now(),
      deadline: task.deadline ? Timestamp.fromDate(new Date(task.deadline)) : null,
      importance: String(task.importance || 'medium'),
      urgency: String(task.urgency || 'normal'),
      userId: String(task.userId || 'anonymous'),
    };
    
    console.log('🔍 Firestore data being sent:', firestoreData);
    
    const docRef = await addDoc(collection(db, 'tasks'), firestoreData);
    
    console.log('✅ Task added successfully:', docRef.id);
    
    return {
      id: docRef.id,
      title: task.title,
      description: task.description,
      completed: task.completed || false,
      createdAt: new Date(),
      deadline: task.deadline ? new Date(task.deadline) : undefined,
      importance: task.importance || 'medium',
      urgency: task.urgency || 'normal',
      userId: task.userId || 'anonymous',
    };
  } catch (error: any) { // FIX: Add type annotation
    console.error('❌ Detailed error adding task:', error);
    console.error('❌ Error code:', error.code);
    console.error('❌ Error message:', error.message);
    throw error;
  }
};

export const getTasks = async (): Promise<Task[]> => {
  try {
    console.log('📖 Loading tasks...');
    
    const q = query(
      collection(db, 'tasks'),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const tasks: Task[] = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      
      tasks.push({
        id: doc.id,
        title: data.title || '',
        description: data.description || '',
        completed: Boolean(data.completed),
        createdAt: data.createdAt?.toDate() || new Date(),
        deadline: data.deadline?.toDate() || undefined,
        importance: data.importance || 'medium',
        urgency: data.urgency || 'normal',
        userId: data.userId || 'anonymous',
      });
    });
    
    console.log('✅ Loaded tasks:', tasks.length);
    return tasks;
  } catch (error: any) { // FIX: Add type annotation
    console.error('❌ Error loading tasks:', error);
    return [];
  }
};

export const updateTask = async (id: string, updates: Partial<Omit<Task, 'id'>>): Promise<void> => {
  try {
    const taskRef = doc(db, 'tasks', id);
    
    const updateData: any = {};
    
    if (updates.title !== undefined) updateData.title = String(updates.title);
    if (updates.description !== undefined) updateData.description = String(updates.description);
    if (updates.completed !== undefined) updateData.completed = Boolean(updates.completed);
    if (updates.importance !== undefined) updateData.importance = String(updates.importance);
    if (updates.urgency !== undefined) updateData.urgency = String(updates.urgency);
    if (updates.deadline !== undefined) {
      updateData.deadline = updates.deadline ? Timestamp.fromDate(new Date(updates.deadline)) : null;
    }
    
    await updateDoc(taskRef, updateData);
    console.log('✅ Task updated:', id);
  } catch (error: any) { // FIX: Add type annotation
    console.error('❌ Error updating task:', error);
    throw error;
  }
};

export const deleteTask = async (id: string): Promise<void> => {
  try {
    const taskRef = doc(db, 'tasks', id);
    await deleteDoc(taskRef);
    console.log('✅ Task deleted:', id);
  } catch (error: any) { // FIX: Add type annotation
    console.error('❌ Error deleting task:', error);
    throw error;
  }
};

// Add missing exports
export const createTask = addTask;
export const subscribeToTasks = (userId: string, callback: (tasks: Task[]) => void) => {
  const q = query(
    collection(db, 'tasks'),
    orderBy('createdAt', 'desc')
  );
  
  return onSnapshot(q, (snapshot) => {
    const tasks: Task[] = [];
    snapshot.forEach((doc) => {
      const data = doc.data();
      tasks.push({
        id: doc.id,
        title: data.title || '',
        description: data.description || '',
        completed: Boolean(data.completed),
        createdAt: data.createdAt?.toDate() || new Date(),
        deadline: data.deadline?.toDate() || undefined,
        importance: data.importance || 'medium',
        urgency: data.urgency || 'normal',
        userId: data.userId || 'anonymous',
      });
    });
    callback(tasks);
  }, (error: any) => { // FIX: Add type annotation
    console.error('❌ Error in real-time listener:', error);
  });
};
