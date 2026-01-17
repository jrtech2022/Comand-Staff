import { LucideIcon } from 'lucide-react';

export interface Command {
  id: string;
  syntax: string;
  description?: string;
  category: string;
  isItem?: boolean;
}

export interface Category {
  id: string;
  label: string;
  icon: LucideIcon;
  color: string;
}

export type ToastType = 'success' | 'error';

export interface ToastState {
  message: string;
  type: ToastType;
  visible: boolean;
}