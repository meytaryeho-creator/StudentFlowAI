export interface Subject {
  id: string;
  name: string;
  color: string; // Tailwind class prefix like 'bg-red-100' or hex
}

export interface Course {
  id: string;
  subjectId: string; // Link to Subject
  day: string; // "Sunday", "Monday", etc.
  startTime: string; // "HH:MM"
  endTime: string; // "HH:MM"
  location?: string;
  type: 'lecture' | 'practice' | 'lab';
}

export interface Assignment {
  id: string;
  title: string;
  subjectId?: string; // Link to Subject instead of Course directly
  dueDate: string; // "YYYY-MM-DD"
  estimatedHours: number;
  priority: 'low' | 'medium' | 'high';
  reminderOffset?: number; // Minutes before due date to remind (e.g., 1440 for 1 day)
}

export interface PlannedTask {
  id: string;
  title: string;
  type: 'class' | 'study' | 'assignment' | 'break';
  startTime?: string;
  durationMinutes: number;
  description?: string;
  completed: boolean;
}

export interface DailyPlan {
  date: string; // "YYYY-MM-DD"
  dayName: string;
  tasks: PlannedTask[];
  totalStudyHours: number;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  SCHEDULE = 'SCHEDULE',
  ASSIGNMENTS = 'ASSIGNMENTS',
  CALENDAR = 'CALENDAR',
}
