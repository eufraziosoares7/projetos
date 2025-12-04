
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  TASKS = 'TASKS',
  FINANCE = 'FINANCE',
  SHOPPING = 'SHOPPING',
  ASSISTANT = 'ASSISTANT',
  SETTINGS = 'SETTINGS',
  PREMIUM = 'PREMIUM',
}

export enum Priority {
  LOW = 'Baixa',
  MEDIUM = 'Média',
  HIGH = 'Alta',
}

export enum TaskStatus {
  TODO = 'A Fazer',
  IN_PROGRESS = 'Em Andamento',
  DONE = 'Concluído',
}

export enum ReminderOption {
  NONE = 'none',
  AT_EVENT = 'No horário',
  ONE_HOUR_BEFORE = '1 hora antes',
  ONE_DAY_BEFORE = '1 dia antes',
}

export enum UserMode {
  STANDARD = 'STANDARD',
  PRO = 'PRO',
  CHILD = 'CHILD',
  ELDERLY = 'ELDERLY'
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  assignee: string;
  dueDate: string;
  priority: Priority;
  status: TaskStatus;
  reminder?: ReminderOption;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: string;
  type: 'expense' | 'income';
  paidBy: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: string;
  completed: boolean;
  category: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface UserProfile {
  name: string;
  isPro: boolean;
  theme: 'light' | 'dark';
  mode?: UserMode;
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}