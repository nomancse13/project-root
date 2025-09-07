export type TodoStatus = 'PENDING' | 'IN_PROGRESS' | 'DONE';

export interface Todo {
  id: string;
  title: string;
  description?: string;
  status: any;
  createdAt: string;
  updatedAt: string;
}
