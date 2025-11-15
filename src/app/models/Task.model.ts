export interface Task{
  id?: number;
  taskName: string;
  description: string;
  startDate: string;
  dueDate: string;
  completedDate?: string;
  status: string;
  priority: string;
  assignee: string;
  remarks?: string;
}
