
export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  progress: number;
  dueDate: string;
  assignees: string[];
  status: 'todo' | 'in-progress' | 'done';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface NewsIdea {
  id: string;
  title: string;
  category: string;
  description: string;
  timeAgo: string;
}

export interface User {
  name: string;
  email: string;
  role: 'Admin' | 'User';
  avatar: string;
}

export type ViewType = 'dashboard' | 'tasks' | 'messages' | 'activity' | 'calendar' | 'settings';
