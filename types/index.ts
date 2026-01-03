export interface User {
  id: string;
  email: string;
  name?: string;
  created_at: string;
  updated_at: string;
}

export interface Calendar {
  id: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export interface Day {
  id: string;
  calendar_id: string;
  date: string;
  canvas_data?: string;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: string;
  calendar_id: string;
  day_id?: string;
  text: string;
  completed: boolean;
  date: string;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: string;
  calendar_id: string;
  day_id?: string;
  task_id?: string;
  text: string;
  is_pinned: boolean;
  date: string;
  created_at: string;
  updated_at: string;
}

export interface TimeSlot {
  id: string;
  day_id: string;
  time: string;
  canvas_data?: string;
  created_at: string;
  updated_at: string;
}

