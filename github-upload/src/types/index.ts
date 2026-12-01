export type TrackerCategory =
  | 'habit'
  | 'task'
  | 'goal'
  | 'study'
  | 'fitness'
  | 'sleep'
  | 'nutrition'
  | 'finance'
  | 'time'
  | 'journal'
  | 'custom';

export type TrackerFrequency = 'daily' | 'weekly' | 'monthly' | 'custom';
export type TrackerStatus = 'active' | 'paused' | 'completed' | 'archived';

export interface Tracker {
  id: string;
  name: string;
  description?: string;
  category: TrackerCategory;
  icon: string;
  color: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  frequency: TrackerFrequency;
  startDate: string; // YYYY-MM-DD
  deadline?: string; // YYYY-MM-DD
  status: TrackerStatus;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TrackerEntry {
  id: string;
  trackerId: string;
  value: number;
  notes?: string;
  recordedAt: string; // YYYY-MM-DD
  createdAt: string;
}

export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskStatus = 'todo' | 'in_progress' | 'completed';

export interface TaskItem {
  id: string;
  title: string;
  description?: string;
  projectName: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate?: string;
  dueTime?: string;
  completedAt?: string;
  trackerId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface HabitItem {
  id: string;
  name: string;
  category: string;
  targetFrequencyDays: string[]; // e.g. ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']
  targetCountPerDay: number;
  currentStreak: number;
  longestStreak: number;
  status: 'active' | 'archived';
  trackerId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface HabitLog {
  id: string;
  habitId: string;
  completedDate: string; // YYYY-MM-DD
  completedCount: number;
  notes?: string;
  createdAt: string;
}

export type GoalStatus = 'not_started' | 'in_progress' | 'achieved' | 'abandoned';

export interface GoalMilestone {
  id: string;
  goalId: string;
  title: string;
  isCompleted: boolean;
  completedAt?: string;
  dueDate?: string;
  sortOrder: number;
}

export interface GoalItem {
  id: string;
  title: string;
  description?: string;
  category: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  startDate: string;
  targetDate?: string;
  status: GoalStatus;
  milestones: GoalMilestone[];
  trackerId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StudySession {
  id: string;
  subject: string;
  topic?: string;
  durationMinutes: number;
  notes?: string;
  sessionDate: string; // YYYY-MM-DD
  trackerId?: string;
  createdAt: string;
}

export interface FitnessActivity {
  id: string;
  activityType: 'workout' | 'run' | 'cycling' | 'yoga' | 'swim' | 'walk' | 'other';
  durationMinutes: number;
  caloriesBurned: number;
  distanceKm?: number;
  notes?: string;
  activityDate: string; // YYYY-MM-DD
  trackerId?: string;
  createdAt: string;
}

export interface SleepLog {
  id: string;
  sleepDate: string; // YYYY-MM-DD
  bedtime: string; // HH:MM
  wakeTime: string; // HH:MM
  durationHours: number;
  qualityScore: number; // 1-10
  notes?: string;
  trackerId?: string;
  createdAt: string;
}

export interface NutritionLog {
  id: string;
  logDate: string; // YYYY-MM-DD
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'water';
  foodItems: string;
  calories: number;
  waterMl: number;
  notes?: string;
  trackerId?: string;
  createdAt: string;
}

export interface FinanceTransaction {
  id: string;
  type: 'income' | 'expense' | 'savings' | 'investment';
  category: string;
  amount: number;
  currency: string;
  description: string;
  transactionDate: string; // YYYY-MM-DD
  trackerId?: string;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  mood: 'great' | 'good' | 'neutral' | 'low' | 'rough';
  tags: string[];
  entryDate: string; // YYYY-MM-DD
  createdAt: string;
  updatedAt: string;
}

export interface NoteItem {
  id: string;
  title: string;
  content: string;
  category: string;
  isPinned: boolean;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TimeEntry {
  id: string;
  projectName: string;
  taskTitle?: string;
  category: string;
  startTime: string; // ISO
  endTime?: string; // ISO
  durationSeconds: number;
  isBillable: boolean;
  notes?: string;
  createdAt: string;
}

export interface ReminderItem {
  id: string;
  title: string;
  description?: string;
  remindDate: string; // YYYY-MM-DD
  remindTime: string; // HH:MM
  repeatRule: 'none' | 'daily' | 'weekly' | 'monthly';
  isSnoozed: boolean;
  snoozeUntil?: string;
  isCompleted: boolean;
  status: 'pending' | 'completed' | 'dismissed';
  relatedEntityType: 'task' | 'habit' | 'tracker' | 'general';
  relatedEntityId?: string;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'reminder' | 'streak' | 'milestone' | 'system';
  isRead: boolean;
  readAt?: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  timezone: string;
  notificationPreferences: {
    inApp: boolean;
    browser: boolean;
    sound: boolean;
    quietHoursEnabled: boolean;
    quietHoursStart: string;
    quietHoursEnd: string;
  };
}

export type MemoryCategory =
  | 'milestone'
  | 'achievement'
  | 'reflection'
  | 'gratitude'
  | 'breakthrough'
  | 'habit_streak'
  | 'personal';

export interface MemoryItem {
  id: string;
  title: string;
  description: string;
  category: MemoryCategory;
  memoryDate: string; // YYYY-MM-DD
  mood?: 'great' | 'good' | 'neutral' | 'low' | 'rough';
  tags: string[];
  isFavorite: boolean;
  relatedTrackerId?: string;
  relatedGoalId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthSession {
  isAuthenticated: boolean;
  user: UserProfile | null;
  rememberMe: boolean;
  lastLoginAt: string;
}
