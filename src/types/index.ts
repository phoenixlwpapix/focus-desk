export type Priority = 'low' | 'medium' | 'high';
export type TaskStatus = 'backlog' | 'doing' | 'waiting' | 'done';

export interface Client {
  id: string;
  name: string;
  note: string;
  status: 'active' | 'archived';
  avatarColor: string;
  createdAt: string;
}

export interface Project {
  id: string;
  clientId: string;
  title: string;
  priority: Priority;
  dueDate?: string;
  createdAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  content: string;
  status: TaskStatus;
  assignee?: string;
  tags: string[];
  priority: Priority;
  dueDate?: string;
  createdAt: string;
}
