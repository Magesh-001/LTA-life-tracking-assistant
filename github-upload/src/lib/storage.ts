import type {
  Tracker,
  TrackerEntry,
  TaskItem,
  HabitItem,
  HabitLog,
  GoalItem,
  StudySession,
  FitnessActivity,
  SleepLog,
  NutritionLog,
  FinanceTransaction,
  JournalEntry,
  NoteItem,
  MemoryItem,
  TimeEntry,
  ReminderItem,
  NotificationItem,
  UserProfile,
  AuthSession,
} from '../types/index.ts';

export interface AppState {
  profile: UserProfile;
  trackers: Tracker[];
  trackerEntries: TrackerEntry[];
  tasks: TaskItem[];
  habits: HabitItem[];
  habitLogs: HabitLog[];
  goals: GoalItem[];
  studySessions: StudySession[];
  fitnessActivities: FitnessActivity[];
  sleepLogs: SleepLog[];
  nutritionLogs: NutritionLog[];
  financeTransactions: FinanceTransaction[];
  journalEntries: JournalEntry[];
  notes: NoteItem[];
  memories: MemoryItem[];
  timeEntries: TimeEntry[];
  reminders: ReminderItem[];
  notifications: NotificationItem[];
  lastSavedAt?: string;
}

const STORAGE_KEY = 'lta_app_state_v1';
const AUTH_SESSION_KEY = 'lta_auth_session_v1';

// Strictly Zero-Start Initial State (Honest Zero-Start per design spec)
export const initialZeroState: AppState = {
  profile: {
    id: 'user_local_1',
    email: 'alex@example.com',
    displayName: 'Alex',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
    notificationPreferences: {
      inApp: true,
      browser: true,
      sound: true,
      quietHoursEnabled: false,
      quietHoursStart: '22:00',
      quietHoursEnd: '07:00',
    },
  },
  trackers: [],
  trackerEntries: [],
  tasks: [],
  habits: [],
  habitLogs: [],
  goals: [],
  studySessions: [],
  fitnessActivities: [],
  sleepLogs: [],
  nutritionLogs: [],
  financeTransactions: [],
  journalEntries: [],
  notes: [],
  memories: [],
  timeEntries: [],
  reminders: [],
  notifications: [],
  lastSavedAt: new Date().toISOString(),
};

export function loadStoredState(): AppState {
  if (typeof window === 'undefined') return initialZeroState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialZeroState;
    const parsed = JSON.parse(raw);
    return {
      ...initialZeroState,
      ...parsed,
      memories: Array.isArray(parsed.memories) ? parsed.memories : [],
      profile: {
        ...initialZeroState.profile,
        ...(parsed.profile || {}),
      },
    };
  } catch (err) {
    console.error('Failed to load LTA state from localStorage:', err);
    return initialZeroState;
  }
}

export function saveStoredState(state: AppState): void {
  if (typeof window === 'undefined') return;
  try {
    const stateWithTimestamp = {
      ...state,
      lastSavedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateWithTimestamp));
  } catch (err) {
    console.error('Failed to persist LTA state to localStorage:', err);
  }
}

export function resetToZeroState(): AppState {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
  return initialZeroState;
}

// ----------------------------------------------------------------------------
// AUTH SESSION MANAGEMENT (REMEMBER ME)
// ----------------------------------------------------------------------------
export const defaultGuestSession: AuthSession = {
  isAuthenticated: false,
  user: null,
  rememberMe: false,
  lastLoginAt: '',
};

export function loadAuthSession(): AuthSession {
  if (typeof window === 'undefined') return defaultGuestSession;
  try {
    // Check localStorage (for Remember Me) first, then sessionStorage
    const localRaw = localStorage.getItem(AUTH_SESSION_KEY);
    if (localRaw) {
      const parsed = JSON.parse(localRaw);
      if (parsed.isAuthenticated) return parsed;
    }

    const sessionRaw = sessionStorage.getItem(AUTH_SESSION_KEY);
    if (sessionRaw) {
      const parsed = JSON.parse(sessionRaw);
      if (parsed.isAuthenticated) return parsed;
    }

    return defaultGuestSession;
  } catch (err) {
    console.error('Failed to load auth session:', err);
    return defaultGuestSession;
  }
}

export function saveAuthSession(session: AuthSession): void {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(session);
    if (session.rememberMe) {
      localStorage.setItem(AUTH_SESSION_KEY, serialized);
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    } else {
      sessionStorage.setItem(AUTH_SESSION_KEY, serialized);
      localStorage.removeItem(AUTH_SESSION_KEY);
    }
  } catch (err) {
    console.error('Failed to save auth session:', err);
  }
}

export function clearAuthSession(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(AUTH_SESSION_KEY);
    sessionStorage.removeItem(AUTH_SESSION_KEY);
  } catch (err) {
    console.error('Failed to clear auth session:', err);
  }
}

// ----------------------------------------------------------------------------
// CLIENT MEMORY METRICS & DIAGNOSTICS
// ----------------------------------------------------------------------------
export function getClientMemoryDiagnostics(state: AppState) {
  const totalItems =
    state.trackers.length +
    state.trackerEntries.length +
    state.tasks.length +
    state.habits.length +
    state.habitLogs.length +
    state.goals.length +
    state.studySessions.length +
    state.fitnessActivities.length +
    state.sleepLogs.length +
    state.nutritionLogs.length +
    state.financeTransactions.length +
    state.journalEntries.length +
    state.notes.length +
    state.memories.length +
    state.timeEntries.length +
    state.reminders.length;

  let estimatedSizeKb = 0;
  if (typeof window !== 'undefined') {
    const raw = localStorage.getItem(STORAGE_KEY) || '';
    estimatedSizeKb = Math.round((raw.length * 2) / 1024 * 10) / 10;
  }

  return {
    totalItems,
    estimatedSizeKb,
    lastSavedAt: state.lastSavedAt || new Date().toISOString(),
  };
}
