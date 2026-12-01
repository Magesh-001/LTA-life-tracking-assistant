import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  AppState,
  loadStoredState,
  saveStoredState,
  resetToZeroState,
  initialZeroState,
  loadAuthSession,
  saveAuthSession,
  clearAuthSession,
  getClientMemoryDiagnostics,
} from '../lib/storage';
import {
  checkMongoHealth,
  loadStateFromMongo,
  saveStateToMongo,
} from '../lib/mongodb';
import {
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
} from '../types';
import {
  getTodayDateString,
  calculateStreakFromDates,
} from '../lib/dateUtils';

interface TrackingContextType {
  state: AppState;
  authSession: AuthSession;
  login: (email: string, displayName?: string, rememberMe?: boolean) => void;
  logout: () => void;

  // Tracker operations
  createTracker: (tracker: Omit<Tracker, 'id' | 'currentValue' | 'isArchived' | 'createdAt' | 'updatedAt'>) => Tracker;
  updateTracker: (id: string, updates: Partial<Tracker>) => void;
  deleteTracker: (id: string) => void;
  archiveTracker: (id: string) => void;
  restoreTracker: (id: string) => void;
  recordTrackerEntry: (trackerId: string, value: number, notes?: string, recordedAt?: string) => void;
  deleteTrackerEntry: (id: string) => void;

  // Task operations
  addTask: (task: Omit<TaskItem, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, updates: Partial<TaskItem>) => void;
  toggleTaskStatus: (id: string) => void;
  deleteTask: (id: string) => void;

  // Habit operations
  addHabit: (habit: Omit<HabitItem, 'id' | 'currentStreak' | 'longestStreak' | 'createdAt' | 'updatedAt'>) => void;
  updateHabit: (id: string, updates: Partial<HabitItem>) => void;
  toggleHabitDay: (habitId: string, dateStr?: string) => void;
  archiveHabit: (id: string) => void;
  deleteHabit: (id: string) => void;

  // Goal operations
  addGoal: (goal: Omit<GoalItem, 'id' | 'currentValue' | 'createdAt' | 'updatedAt'>) => void;
  updateGoal: (id: string, updates: Partial<GoalItem>) => void;
  toggleGoalMilestone: (goalId: string, milestoneId: string) => void;
  addGoalMilestone: (goalId: string, title: string, dueDate?: string) => void;
  deleteGoal: (id: string) => void;

  // Study operations
  addStudySession: (session: Omit<StudySession, 'id' | 'createdAt'>) => void;
  deleteStudySession: (id: string) => void;

  // Fitness operations
  addFitnessActivity: (activity: Omit<FitnessActivity, 'id' | 'createdAt'>) => void;
  deleteFitnessActivity: (id: string) => void;

  // Sleep operations
  addSleepLog: (log: Omit<SleepLog, 'id' | 'createdAt'>) => void;
  deleteSleepLog: (id: string) => void;

  // Nutrition operations
  addNutritionLog: (log: Omit<NutritionLog, 'id' | 'createdAt'>) => void;
  deleteNutritionLog: (id: string) => void;

  // Finance operations
  addFinanceTransaction: (transaction: Omit<FinanceTransaction, 'id' | 'createdAt'>) => void;
  deleteFinanceTransaction: (id: string) => void;

  // Journal & Notes
  addJournalEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt' | 'updatedAt'>) => void;
  deleteJournalEntry: (id: string) => void;
  addNote: (note: Omit<NoteItem, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNote: (id: string, updates: Partial<NoteItem>) => void;
  deleteNote: (id: string) => void;

  // Memories & Memored Moments (Life Moments Vault)
  addMemory: (memory: Omit<MemoryItem, 'id' | 'createdAt' | 'updatedAt'>) => MemoryItem;
  updateMemory: (id: string, updates: Partial<MemoryItem>) => void;
  deleteMemory: (id: string) => void;
  toggleMemoryFavorite: (id: string) => void;
  autoMemoreAchievements: () => number;

  // Client Memory Persistence & Synchronization
  saveClientMemoryNow: () => void;
  exportClientMemory: () => string;
  importClientMemory: (jsonString: string) => boolean;
  clientMemoryInfo: { totalItems: number; estimatedSizeKb: number; lastSavedAt: string };

  // MongoDB Atlas Cloud Synchronization
  mongoStatus: {
    connected: boolean;
    configured: boolean;
    syncing: boolean;
    database: string;
    lastSyncedAt: string | null;
    message?: string;
  };
  checkMongoConnection: () => Promise<boolean>;
  syncMongoNow: () => Promise<boolean>;

  // Time tracker
  addTimeEntry: (entry: Omit<TimeEntry, 'id' | 'createdAt'>) => void;
  deleteTimeEntry: (id: string) => void;

  // Reminders & Notifications
  addReminder: (reminder: Omit<ReminderItem, 'id' | 'createdAt' | 'isSnoozed' | 'isCompleted'>) => void;
  toggleReminderComplete: (id: string) => void;
  snoozeReminder: (id: string, minutes: number) => void;
  deleteReminder: (id: string) => void;
  markNotificationAsRead: (id: string) => void;
  clearAllNotifications: () => void;
  triggerNotification: (title: string, message: string, type?: NotificationItem['type']) => void;

  // Profile & Settings
  updateProfile: (updates: Partial<UserProfile>) => void;
  resetAllData: () => void;

  // Real Computed Statistics (Zero Start Honesty)
  metrics: {
    totalTrackers: number;
    activeTrackers: number;
    dailyProgressPercent: number;
    tasksTotalCount: number;
    tasksCompletedToday: number;
    tasksScheduledToday: number;
    habitsTotalCount: number;
    habitsCompletedToday: number;
    goalsInProgress: number;
    goalsAchieved: number;
    studyHoursTotal: number;
    studyHoursThisWeek: number;
    fitnessSessionsTotal: number;
    fitnessCaloriesTotal: number;
    sleepAverageHours: number;
    totalIncome: number;
    totalExpenses: number;
    netSavings: number;
    memoriesTotalCount: number;
    weeklyActivityDays: { day: string; shortDay: string; count: number }[];
    unreadNotificationsCount: number;
    upcomingReminders: ReminderItem[];
  };
}

const TrackingContext = createContext<TrackingContextType | undefined>(undefined);

export const TrackingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => loadStoredState());
  const [authSession, setAuthSession] = useState<AuthSession>(() => loadAuthSession());
  const [mongoStatus, setMongoStatus] = useState<{
    connected: boolean;
    configured: boolean;
    syncing: boolean;
    database: string;
    lastSyncedAt: string | null;
    message?: string;
  }>({
    connected: false,
    configured: false,
    syncing: false,
    database: 'lta_life_tracker',
    lastSyncedAt: null,
  });

  const skipNextMongoPushRef = useRef(false);
  const stateRef = useRef(state);
  stateRef.current = state;

  const mongoUserKey = (
    authSession.user?.email ||
    state.profile.email ||
    state.profile.id ||
    'user_local_1'
  )
    .trim()
    .toLowerCase();

  // Automatically save state locally on changes
  useEffect(() => {
    saveStoredState(state);
  }, [state]);

  const mergeRemoteAppState = useCallback((remote: Partial<AppState>): AppState => {
    return {
      ...initialZeroState,
      ...remote,
      memories: Array.isArray(remote.memories) ? remote.memories : [],
      profile: {
        ...initialZeroState.profile,
        ...(remote.profile || {}),
      },
    };
  }, []);

  const checkMongoConnection = useCallback(async (): Promise<boolean> => {
    const health = await checkMongoHealth();
    setMongoStatus((prev) => ({
      ...prev,
      connected: health.connected,
      configured: health.configured,
      database: health.database,
      message: health.message,
    }));
    return health.connected;
  }, []);

  // Hydrate or initialize MongoDB state when connected or user changes
  useEffect(() => {
    let cancelled = false;

    async function initMongoSync() {
      const health = await checkMongoHealth();
      if (cancelled) return;

      setMongoStatus((prev) => ({
        ...prev,
        connected: health.connected,
        configured: health.configured,
        database: health.database,
        message: health.message,
      }));

      if (!health.connected) return;

      try {
        const remote = await loadStateFromMongo(mongoUserKey);
        if (cancelled) return;

        const currentState = stateRef.current;
        const localDiagnostics = getClientMemoryDiagnostics(currentState);
        const localTime = Date.parse(currentState.lastSavedAt || '') || 0;
        const remoteTime = Date.parse(remote.state?.lastSavedAt || remote.updatedAt || '') || 0;

        if (remote.found && remote.state && (localDiagnostics.totalItems === 0 || remoteTime > localTime)) {
          const merged = mergeRemoteAppState(remote.state);
          skipNextMongoPushRef.current = true;
          setState(merged);
          saveStoredState(merged);
          setMongoStatus((prev) => ({
            ...prev,
            lastSyncedAt: remote.updatedAt || new Date().toISOString(),
            message: 'Synced from MongoDB Atlas',
          }));
        } else {
          const saved = await saveStateToMongo(mongoUserKey, currentState);
          if (!cancelled) {
            setMongoStatus((prev) => ({
              ...prev,
              lastSyncedAt: saved.updatedAt,
              message: 'Synced with MongoDB Atlas',
            }));
          }
        }
      } catch (err) {
        if (!cancelled) {
          setMongoStatus((prev) => ({
            ...prev,
            message: err instanceof Error ? err.message : 'MongoDB sync failed',
          }));
        }
      }
    }

    initMongoSync();
    return () => {
      cancelled = true;
    };
  }, [mongoUserKey, mergeRemoteAppState]);

  // Debounced background sync to MongoDB whenever local state changes
  useEffect(() => {
    if (!mongoStatus.connected) return;
    if (skipNextMongoPushRef.current) {
      skipNextMongoPushRef.current = false;
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setMongoStatus((prev) => ({ ...prev, syncing: true }));
        const saved = await saveStateToMongo(mongoUserKey, state);
        setMongoStatus((prev) => ({
          ...prev,
          syncing: false,
          lastSyncedAt: saved.updatedAt,
          message: 'Synced with MongoDB Atlas',
        }));
      } catch (err) {
        setMongoStatus((prev) => ({
          ...prev,
          syncing: false,
          message: err instanceof Error ? err.message : 'MongoDB sync error',
        }));
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [state, mongoStatus.connected, mongoUserKey]);

  const login = (email: string, displayName?: string, rememberMe = true) => {
    const userDisplayName = displayName || email.split('@')[0] || 'User';
    const updatedProfile: UserProfile = {
      ...state.profile,
      email,
      displayName: userDisplayName,
    };
    const session: AuthSession = {
      isAuthenticated: true,
      user: updatedProfile,
      rememberMe,
      lastLoginAt: new Date().toISOString(),
    };
    saveAuthSession(session);
    setAuthSession(session);
    setState((prev) => ({
      ...prev,
      profile: updatedProfile,
    }));
    triggerNotification('Welcome to LTA', `Signed in as ${userDisplayName}`, 'system');
  };

  const logout = () => {
    clearAuthSession();
    setAuthSession({
      isAuthenticated: false,
      user: null,
      rememberMe: false,
      lastLoginAt: '',
    });
    triggerNotification('Signed Out', 'You have been logged out of your session.', 'system');
  };

  const generateId = () => {
    return 'lta_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now();
  };

  // --------------------------------------------------------------------------
  // TRACKERS
  // --------------------------------------------------------------------------
  const createTracker = (
    data: Omit<Tracker, 'id' | 'currentValue' | 'isArchived' | 'createdAt' | 'updatedAt'>
  ): Tracker => {
    const now = new Date().toISOString();
    const newTracker: Tracker = {
      ...data,
      id: generateId(),
      currentValue: 0,
      isArchived: false,
      createdAt: now,
      updatedAt: now,
    };
    setState((prev) => ({
      ...prev,
      trackers: [...prev.trackers, newTracker],
    }));
    triggerNotification('Tracker Created', `"${newTracker.name}" is now ready for tracking!`, 'system');
    return newTracker;
  };

  const updateTracker = (id: string, updates: Partial<Tracker>) => {
    setState((prev) => ({
      ...prev,
      trackers: prev.trackers.map((t) =>
        t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
      ),
    }));
  };

  const deleteTracker = (id: string) => {
    setState((prev) => ({
      ...prev,
      trackers: prev.trackers.filter((t) => t.id !== id),
      trackerEntries: prev.trackerEntries.filter((e) => e.trackerId !== id),
    }));
  };

  const archiveTracker = (id: string) => {
    setState((prev) => ({
      ...prev,
      trackers: prev.trackers.map((t) =>
        t.id === id ? { ...t, isArchived: true, status: 'archived', updatedAt: new Date().toISOString() } : t
      ),
    }));
  };

  const restoreTracker = (id: string) => {
    setState((prev) => ({
      ...prev,
      trackers: prev.trackers.map((t) =>
        t.id === id ? { ...t, isArchived: false, status: 'active', updatedAt: new Date().toISOString() } : t
      ),
    }));
  };

  const recordTrackerEntry = (trackerId: string, value: number, notes?: string, recordedAt?: string) => {
    const dateStr = recordedAt || getTodayDateString();
    const newEntry: TrackerEntry = {
      id: generateId(),
      trackerId,
      value,
      notes,
      recordedAt: dateStr,
      createdAt: new Date().toISOString(),
    };

    setState((prev) => {
      const updatedEntries = [...prev.trackerEntries, newEntry];
      // Recalculate tracker current value
      const trackerEntries = updatedEntries.filter((e) => e.trackerId === trackerId);
      const totalVal = trackerEntries.reduce((sum, item) => sum + item.value, 0);

      const updatedTrackers = prev.trackers.map((t) =>
        t.id === trackerId
          ? {
              ...t,
              currentValue: totalVal,
              updatedAt: new Date().toISOString(),
            }
          : t
      );

      return {
        ...prev,
        trackers: updatedTrackers,
        trackerEntries: updatedEntries,
      };
    });
  };

  const deleteTrackerEntry = (id: string) => {
    setState((prev) => {
      const target = prev.trackerEntries.find((e) => e.id === id);
      if (!target) return prev;
      const updatedEntries = prev.trackerEntries.filter((e) => e.id !== id);
      const trackerEntries = updatedEntries.filter((e) => e.trackerId === target.trackerId);
      const totalVal = trackerEntries.reduce((sum, item) => sum + item.value, 0);

      const updatedTrackers = prev.trackers.map((t) =>
        t.id === target.trackerId
          ? { ...t, currentValue: totalVal, updatedAt: new Date().toISOString() }
          : t
      );

      return {
        ...prev,
        trackers: updatedTrackers,
        trackerEntries: updatedEntries,
      };
    });
  };

  // --------------------------------------------------------------------------
  // TASKS
  // --------------------------------------------------------------------------
  const addTask = (data: Omit<TaskItem, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const newTask: TaskItem = {
      ...data,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };
    setState((prev) => ({
      ...prev,
      tasks: [...prev.tasks, newTask],
    }));
  };

  const updateTask = (id: string, updates: Partial<TaskItem>) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
      ),
    }));
  };

  const toggleTaskStatus = (id: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => {
        if (t.id === id) {
          const nextStatus = t.status === 'completed' ? 'todo' : 'completed';
          return {
            ...t,
            status: nextStatus,
            completedAt: nextStatus === 'completed' ? new Date().toISOString() : undefined,
            updatedAt: new Date().toISOString(),
          };
        }
        return t;
      }),
    }));
  };

  const deleteTask = (id: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    }));
  };

  // --------------------------------------------------------------------------
  // HABITS & REAL STREAKS
  // --------------------------------------------------------------------------
  const addHabit = (
    data: Omit<HabitItem, 'id' | 'currentStreak' | 'longestStreak' | 'createdAt' | 'updatedAt'>
  ) => {
    const now = new Date().toISOString();
    const newHabit: HabitItem = {
      ...data,
      id: generateId(),
      currentStreak: 0,
      longestStreak: 0,
      createdAt: now,
      updatedAt: now,
    };
    setState((prev) => ({
      ...prev,
      habits: [...prev.habits, newHabit],
    }));
  };

  const updateHabit = (id: string, updates: Partial<HabitItem>) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) =>
        h.id === id ? { ...h, ...updates, updatedAt: new Date().toISOString() } : h
      ),
    }));
  };

  const toggleHabitDay = (habitId: string, dateStr?: string) => {
    const targetDate = dateStr || getTodayDateString();
    setState((prev) => {
      const existingIndex = prev.habitLogs.findIndex(
        (l) => l.habitId === habitId && l.completedDate === targetDate
      );

      let updatedLogs: HabitLog[];
      if (existingIndex >= 0) {
        // Remove log
        updatedLogs = prev.habitLogs.filter((_, idx) => idx !== existingIndex);
      } else {
        // Add log
        const newLog: HabitLog = {
          id: generateId(),
          habitId,
          completedDate: targetDate,
          completedCount: 1,
          createdAt: new Date().toISOString(),
        };
        updatedLogs = [...prev.habitLogs, newLog];
      }

      // Compute streak based on real dates
      const habitDates = updatedLogs
        .filter((l) => l.habitId === habitId)
        .map((l) => l.completedDate);
      const { currentStreak, longestStreak } = calculateStreakFromDates(habitDates);

      const updatedHabits = prev.habits.map((h) =>
        h.id === habitId
          ? {
              ...h,
              currentStreak,
              longestStreak: Math.max(h.longestStreak, longestStreak),
              updatedAt: new Date().toISOString(),
            }
          : h
      );

      return {
        ...prev,
        habits: updatedHabits,
        habitLogs: updatedLogs,
      };
    });
  };

  const archiveHabit = (id: string) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) =>
        h.id === id ? { ...h, status: 'archived', updatedAt: new Date().toISOString() } : h
      ),
    }));
  };

  const deleteHabit = (id: string) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== id),
      habitLogs: prev.habitLogs.filter((l) => l.habitId !== id),
    }));
  };

  // --------------------------------------------------------------------------
  // GOALS & MILESTONES
  // --------------------------------------------------------------------------
  const addGoal = (goal: Omit<GoalItem, 'id' | 'currentValue' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const newGoal: GoalItem = {
      ...goal,
      id: generateId(),
      currentValue: 0,
      createdAt: now,
      updatedAt: now,
    };
    setState((prev) => ({
      ...prev,
      goals: [...prev.goals, newGoal],
    }));
  };

  const updateGoal = (id: string, updates: Partial<GoalItem>) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id === id ? { ...g, ...updates, updatedAt: new Date().toISOString() } : g
      ),
    }));
  };

  const toggleGoalMilestone = (goalId: string, milestoneId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => {
        if (g.id !== goalId) return g;
        const updatedMilestones = g.milestones.map((m) =>
          m.id === milestoneId
            ? {
                ...m,
                isCompleted: !m.isCompleted,
                completedAt: !m.isCompleted ? new Date().toISOString() : undefined,
              }
            : m
        );
        const completedCount = updatedMilestones.filter((m) => m.isCompleted).length;
        const totalCount = updatedMilestones.length;
        const calcProgress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : g.currentValue;

        return {
          ...g,
          milestones: updatedMilestones,
          currentValue: calcProgress,
          status: calcProgress === 100 ? 'achieved' : 'in_progress',
          updatedAt: new Date().toISOString(),
        };
      }),
    }));
  };

  const addGoalMilestone = (goalId: string, title: string, dueDate?: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => {
        if (g.id !== goalId) return g;
        const newM = {
          id: generateId(),
          goalId,
          title,
          isCompleted: false,
          dueDate,
          sortOrder: g.milestones.length,
        };
        const updatedMilestones = [...g.milestones, newM];
        return {
          ...g,
          milestones: updatedMilestones,
          updatedAt: new Date().toISOString(),
        };
      }),
    }));
  };

  const deleteGoal = (id: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== id),
    }));
  };

  // --------------------------------------------------------------------------
  // STUDY SESSIONS
  // --------------------------------------------------------------------------
  const addStudySession = (session: Omit<StudySession, 'id' | 'createdAt'>) => {
    const newSession: StudySession = {
      ...session,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      studySessions: [...prev.studySessions, newSession],
    }));
  };

  const deleteStudySession = (id: string) => {
    setState((prev) => ({
      ...prev,
      studySessions: prev.studySessions.filter((s) => s.id !== id),
    }));
  };

  // --------------------------------------------------------------------------
  // FITNESS ACTIVITIES
  // --------------------------------------------------------------------------
  const addFitnessActivity = (activity: Omit<FitnessActivity, 'id' | 'createdAt'>) => {
    const newAct: FitnessActivity = {
      ...activity,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      fitnessActivities: [...prev.fitnessActivities, newAct],
    }));
  };

  const deleteFitnessActivity = (id: string) => {
    setState((prev) => ({
      ...prev,
      fitnessActivities: prev.fitnessActivities.filter((a) => a.id !== id),
    }));
  };

  // --------------------------------------------------------------------------
  // SLEEP & NUTRITION
  // --------------------------------------------------------------------------
  const addSleepLog = (log: Omit<SleepLog, 'id' | 'createdAt'>) => {
    const newLog: SleepLog = {
      ...log,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      sleepLogs: [...prev.sleepLogs, newLog],
    }));
  };

  const deleteSleepLog = (id: string) => {
    setState((prev) => ({
      ...prev,
      sleepLogs: prev.sleepLogs.filter((s) => s.id !== id),
    }));
  };

  const addNutritionLog = (log: Omit<NutritionLog, 'id' | 'createdAt'>) => {
    const newLog: NutritionLog = {
      ...log,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      nutritionLogs: [...prev.nutritionLogs, newLog],
    }));
  };

  const deleteNutritionLog = (id: string) => {
    setState((prev) => ({
      ...prev,
      nutritionLogs: prev.nutritionLogs.filter((n) => n.id !== id),
    }));
  };

  // --------------------------------------------------------------------------
  // FINANCE
  // --------------------------------------------------------------------------
  const addFinanceTransaction = (transaction: Omit<FinanceTransaction, 'id' | 'createdAt'>) => {
    const newTx: FinanceTransaction = {
      ...transaction,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      financeTransactions: [...prev.financeTransactions, newTx],
    }));
  };

  const deleteFinanceTransaction = (id: string) => {
    setState((prev) => ({
      ...prev,
      financeTransactions: prev.financeTransactions.filter((f) => f.id !== id),
    }));
  };

  // --------------------------------------------------------------------------
  // JOURNAL & NOTES
  // --------------------------------------------------------------------------
  const addJournalEntry = (entry: Omit<JournalEntry, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const newEntry: JournalEntry = {
      ...entry,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };
    setState((prev) => ({
      ...prev,
      journalEntries: [...prev.journalEntries, newEntry],
    }));
  };

  const deleteJournalEntry = (id: string) => {
    setState((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.filter((j) => j.id !== id),
    }));
  };

  const addNote = (note: Omit<NoteItem, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const newNote: NoteItem = {
      ...note,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };
    setState((prev) => ({
      ...prev,
      notes: [...prev.notes, newNote],
    }));
  };

  const updateNote = (id: string, updates: Partial<NoteItem>) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.map((n) =>
        n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n
      ),
    }));
  };

  const deleteNote = (id: string) => {
    setState((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== id),
    }));
  };

  // --------------------------------------------------------------------------
  // MEMORIES & MEMORED MOMENTS
  // --------------------------------------------------------------------------
  const addMemory = (memory: Omit<MemoryItem, 'id' | 'createdAt' | 'updatedAt'>): MemoryItem => {
    const now = new Date().toISOString();
    const newMemory: MemoryItem = {
      ...memory,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };
    setState((prev) => ({
      ...prev,
      memories: [newMemory, ...(prev.memories || [])],
    }));
    triggerNotification('Memory Captured', `"${newMemory.title}" is now permanently memorized!`, 'milestone');
    return newMemory;
  };

  const updateMemory = (id: string, updates: Partial<MemoryItem>) => {
    setState((prev) => ({
      ...prev,
      memories: (prev.memories || []).map((m) =>
        m.id === id ? { ...m, ...updates, updatedAt: new Date().toISOString() } : m
      ),
    }));
  };

  const deleteMemory = (id: string) => {
    setState((prev) => ({
      ...prev,
      memories: (prev.memories || []).filter((m) => m.id !== id),
    }));
  };

  const toggleMemoryFavorite = (id: string) => {
    setState((prev) => ({
      ...prev,
      memories: (prev.memories || []).map((m) =>
        m.id === id ? { ...m, isFavorite: !m.isFavorite, updatedAt: new Date().toISOString() } : m
      ),
    }));
  };

  const autoMemoreAchievements = (): number => {
    let createdCount = 0;
    const now = new Date().toISOString();
    const existingTitles = new Set((state.memories || []).map((m) => m.title));
    const newMemories: MemoryItem[] = [];

    // Check completed goals
    state.goals.forEach((goal) => {
      if (goal.status === 'achieved') {
        const title = `Goal Accomplished: ${goal.title}`;
        if (!existingTitles.has(title)) {
          newMemories.push({
            id: generateId(),
            title,
            description: goal.description || `Successfully reached target milestone of ${goal.targetValue} ${goal.unit}.`,
            category: 'achievement',
            memoryDate: goal.updatedAt.slice(0, 10),
            mood: 'great',
            tags: ['Goal', 'Milestone', goal.category],
            isFavorite: true,
            relatedGoalId: goal.id,
            createdAt: now,
            updatedAt: now,
          });
          existingTitles.add(title);
          createdCount++;
        }
      }
    });

    // Check habits with streaks >= 3
    state.habits.forEach((habit) => {
      if (habit.currentStreak >= 3 || habit.longestStreak >= 5) {
        const streakNum = Math.max(habit.currentStreak, habit.longestStreak);
        const title = `${streakNum}-Day Streak: ${habit.name}`;
        if (!existingTitles.has(title)) {
          newMemories.push({
            id: generateId(),
            title,
            description: `Built consistent momentum by completing "${habit.name}" across ${streakNum} calendar days.`,
            category: 'habit_streak',
            memoryDate: getTodayDateString(),
            mood: 'great',
            tags: ['Habit', 'Streak', habit.category],
            isFavorite: streakNum >= 7,
            createdAt: now,
            updatedAt: now,
          });
          existingTitles.add(title);
          createdCount++;
        }
      }
    });

    // Check significant study sessions (>= 60 mins)
    state.studySessions.forEach((s) => {
      if (s.durationMinutes >= 60) {
        const title = `Deep Study Marathon: ${s.subject}`;
        if (!existingTitles.has(title)) {
          newMemories.push({
            id: generateId(),
            title,
            description: `Dedicated ${s.durationMinutes} minutes of focused learning on ${s.subject}${s.topic ? ` (${s.topic})` : ''}.`,
            category: 'breakthrough',
            memoryDate: s.sessionDate,
            mood: 'good',
            tags: ['Study', 'DeepWork', s.subject],
            isFavorite: false,
            createdAt: now,
            updatedAt: now,
          });
          existingTitles.add(title);
          createdCount++;
        }
      }
    });

    // Check significant fitness activities (>= 300 kcal or >= 45 mins)
    state.fitnessActivities.forEach((f) => {
      if (f.caloriesBurned >= 300 || f.durationMinutes >= 45) {
        const title = `Fitness Peak: ${f.activityType.toUpperCase()} Session`;
        if (!existingTitles.has(title)) {
          newMemories.push({
            id: generateId(),
            title,
            description: `Burned ${f.caloriesBurned} kcal over ${f.durationMinutes} mins of active training.`,
            category: 'milestone',
            memoryDate: f.activityDate,
            mood: 'great',
            tags: ['Fitness', f.activityType],
            isFavorite: false,
            createdAt: now,
            updatedAt: now,
          });
          existingTitles.add(title);
          createdCount++;
        }
      }
    });

    if (newMemories.length > 0) {
      setState((prev) => ({
        ...prev,
        memories: [...newMemories, ...(prev.memories || [])],
      }));
      triggerNotification('Memories Created', `${newMemories.length} milestone moments have been memored!`, 'milestone');
    }

    return createdCount;
  };

  // --------------------------------------------------------------------------
  // CLIENT MEMORY PERSISTENCE & SYNCHRONIZATION
  // --------------------------------------------------------------------------
  const saveClientMemoryNow = useCallback(() => {
    saveStoredState(state);
    if (mongoStatus.connected) {
      saveStateToMongo(mongoUserKey, state)
        .then((saved) => {
          setMongoStatus((prev) => ({
            ...prev,
            lastSyncedAt: saved.updatedAt,
            message: 'Synced with MongoDB Atlas',
          }));
        })
        .catch(() => {
          // Local save already succeeded
        });
    }
    triggerNotification('Client Memory Saved', 'All client records are remembered locally in storage.', 'system');
  }, [state, mongoStatus.connected, mongoUserKey]);

  const syncMongoNow = useCallback(async (): Promise<boolean> => {
    setMongoStatus((prev) => ({ ...prev, syncing: true }));
    const health = await checkMongoHealth();
    if (!health.connected) {
      setMongoStatus((prev) => ({
        ...prev,
        connected: false,
        configured: health.configured,
        syncing: false,
        database: health.database,
        message: health.message,
      }));
      return false;
    }

    try {
      const saved = await saveStateToMongo(mongoUserKey, stateRef.current);
      setMongoStatus({
        connected: true,
        configured: true,
        syncing: false,
        database: health.database,
        lastSyncedAt: saved.updatedAt,
        message: 'Synced with MongoDB Atlas',
      });
      triggerNotification('MongoDB Synced', `Saved your data to ${health.database}.app_states`, 'system');
      return true;
    } catch (err) {
      setMongoStatus((prev) => ({
        ...prev,
        connected: false,
        syncing: false,
        message: err instanceof Error ? err.message : 'MongoDB sync failed',
      }));
      return false;
    }
  }, [mongoUserKey]);

  const exportClientMemory = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importClientMemory = useCallback((jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed || typeof parsed !== 'object') return false;
      const merged: AppState = {
        ...initialZeroState,
        ...parsed,
        memories: Array.isArray(parsed.memories) ? parsed.memories : [],
        profile: {
          ...initialZeroState.profile,
          ...(parsed.profile || {}),
        },
        lastSavedAt: new Date().toISOString(),
      };
      setState(merged);
      saveStoredState(merged);
      triggerNotification('Memory Restored', 'Client memory state imported successfully!', 'system');
      return true;
    } catch (err) {
      console.error('Failed to parse imported client memory:', err);
      return false;
    }
  }, []);

  const clientMemoryInfo = useMemo(() => {
    return getClientMemoryDiagnostics(state);
  }, [state]);

  // --------------------------------------------------------------------------
  // TIME TRACKING
  // --------------------------------------------------------------------------
  const addTimeEntry = (entry: Omit<TimeEntry, 'id' | 'createdAt'>) => {
    const newEntry: TimeEntry = {
      ...entry,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      timeEntries: [...prev.timeEntries, newEntry],
    }));
  };

  const deleteTimeEntry = (id: string) => {
    setState((prev) => ({
      ...prev,
      timeEntries: prev.timeEntries.filter((t) => t.id !== id),
    }));
  };

  // --------------------------------------------------------------------------
  // REMINDERS & NOTIFICATIONS
  // --------------------------------------------------------------------------
  const addReminder = (
    reminder: Omit<ReminderItem, 'id' | 'createdAt' | 'isSnoozed' | 'isCompleted'>
  ) => {
    const newReminder: ReminderItem = {
      ...reminder,
      id: generateId(),
      isSnoozed: false,
      isCompleted: false,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      reminders: [...prev.reminders, newReminder],
    }));
    triggerNotification('Reminder Scheduled', `Set for ${newReminder.remindTime} (${newReminder.title})`, 'reminder');
  };

  const toggleReminderComplete = (id: string) => {
    setState((prev) => ({
      ...prev,
      reminders: prev.reminders.map((r) =>
        r.id === id
          ? {
              ...r,
              isCompleted: !r.isCompleted,
              status: !r.isCompleted ? 'completed' : 'pending',
            }
          : r
      ),
    }));
  };

  const snoozeReminder = (id: string, minutes: number) => {
    const snoozeTime = new Date();
    snoozeTime.setMinutes(snoozeTime.getMinutes() + minutes);

    setState((prev) => ({
      ...prev,
      reminders: prev.reminders.map((r) =>
        r.id === id
          ? {
              ...r,
              isSnoozed: true,
              snoozeUntil: snoozeTime.toISOString(),
            }
          : r
      ),
    }));
    triggerNotification('Reminder Snoozed', `Snoozed for ${minutes} minutes`, 'system');
  };

  const deleteReminder = (id: string) => {
    setState((prev) => ({
      ...prev,
      reminders: prev.reminders.filter((r) => r.id !== id),
    }));
  };

  const triggerNotification = (title: string, message: string, type: NotificationItem['type'] = 'system') => {
    // Check quiet hours
    const { quietHoursEnabled, quietHoursStart, quietHoursEnd } = state.profile.notificationPreferences;
    if (quietHoursEnabled) {
      const now = new Date();
      const currentHM = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      if (currentHM >= quietHoursStart || currentHM <= quietHoursEnd) {
        // Quiet hours active, suppress audible notification
      }
    }

    const newNotif: NotificationItem = {
      id: generateId(),
      title,
      message,
      type,
      isRead: false,
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      notifications: [newNotif, ...prev.notifications].slice(0, 50),
    }));

    // Trigger browser notification if permitted and enabled
    if (state.profile.notificationPreferences.browser && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(`LTA: ${title}`, {
          body: message,
          icon: '/favicon.ico',
        });
      } catch (err) {
        // Browser notification error ignore
      }
    }
  };

  const markNotificationAsRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true, readAt: new Date().toISOString() } : n
      ),
    }));
  };

  const clearAllNotifications = () => {
    setState((prev) => ({
      ...prev,
      notifications: [],
    }));
  };

  // --------------------------------------------------------------------------
  // PROFILE & RESET
  // --------------------------------------------------------------------------
  const updateProfile = (updates: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...updates,
      },
    }));
  };

  const resetAllData = () => {
    const zero = resetToZeroState();
    setState(zero);
  };

  // --------------------------------------------------------------------------
  // METRICS & ZERO-START CALCULATIONS
  // --------------------------------------------------------------------------
  const metrics = useMemo(() => {
    const todayStr = getTodayDateString();

    const activeTrackersList = state.trackers.filter((t) => !t.isArchived);
    const totalTrackers = state.trackers.length;
    const activeTrackers = activeTrackersList.length;

    // Tasks scheduled for today or completed today
    const tasksScheduledTodayList = state.tasks.filter((t) => t.dueDate === todayStr);
    const tasksCompletedTodayList = state.tasks.filter(
      (t) => t.status === 'completed' && t.completedAt?.startsWith(todayStr)
    );
    const tasksScheduledToday = tasksScheduledTodayList.length;
    const tasksCompletedToday = tasksCompletedTodayList.length;
    const tasksTotalCount = state.tasks.length;

    // Habits
    const activeHabits = state.habits.filter((h) => h.status === 'active');
    const habitsTotalCount = activeHabits.length;
    const habitsCompletedTodayList = state.habitLogs.filter(
      (l) => l.completedDate === todayStr && activeHabits.some((h) => h.id === l.habitId)
    );
    const habitsCompletedToday = habitsCompletedTodayList.length;

    // Daily Progress % (Start from 0! If no tasks or habits, exactly 0%)
    const totalDailyItems = tasksScheduledToday + habitsTotalCount;
    const completedDailyItems = tasksCompletedToday + habitsCompletedToday;
    const dailyProgressPercent =
      totalDailyItems > 0 ? Math.round((completedDailyItems / totalDailyItems) * 100) : 0;

    // Goals
    const goalsInProgress = state.goals.filter((g) => g.status === 'in_progress').length;
    const goalsAchieved = state.goals.filter((g) => g.status === 'achieved').length;

    // Study
    const studyHoursTotal = Number(
      (state.studySessions.reduce((sum, s) => sum + s.durationMinutes, 0) / 60).toFixed(1)
    );

    // Study this week
    const now = new Date();
    const dayOfWeek = (now.getDay() + 6) % 7; // Monday = 0
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - dayOfWeek);
    startOfWeek.setHours(0, 0, 0, 0);

    const studyThisWeekSessions = state.studySessions.filter((s) => {
      const sDate = new Date(s.sessionDate);
      return sDate >= startOfWeek;
    });
    const studyHoursThisWeek = Number(
      (studyThisWeekSessions.reduce((sum, s) => sum + s.durationMinutes, 0) / 60).toFixed(1)
    );

    // Fitness
    const fitnessSessionsTotal = state.fitnessActivities.length;
    const fitnessCaloriesTotal = state.fitnessActivities.reduce((sum, f) => sum + f.caloriesBurned, 0);

    // Sleep average
    const sleepAverageHours =
      state.sleepLogs.length > 0
        ? Number(
            (state.sleepLogs.reduce((sum, s) => sum + s.durationHours, 0) / state.sleepLogs.length).toFixed(1)
          )
        : 0;

    // Finance totals
    const totalIncome = state.financeTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = state.financeTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const netSavings = totalIncome - totalExpenses;

    // Weekly Activity Breakdown (Mon - Sun real counts)
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const weeklyActivityDays = dayNames.map((shortDay, i) => {
      const dayDate = new Date(startOfWeek);
      dayDate.setDate(startOfWeek.getDate() + i);
      const iso = `${dayDate.getFullYear()}-${String(dayDate.getMonth() + 1).padStart(2, '0')}-${String(
        dayDate.getDate()
      ).padStart(2, '0')}`;

      // Sum all recorded activities for that date
      const taskCount = state.tasks.filter((t) => t.completedAt?.startsWith(iso)).length;
      const habitCount = state.habitLogs.filter((h) => h.completedDate === iso).length;
      const studyCount = state.studySessions.filter((s) => s.sessionDate === iso).length;
      const fitCount = state.fitnessActivities.filter((f) => f.activityDate === iso).length;
      const trackerEntriesCount = state.trackerEntries.filter((e) => e.recordedAt === iso).length;

      const totalCount = taskCount + habitCount + studyCount + fitCount + trackerEntriesCount;

      return {
        day: iso,
        shortDay,
        count: totalCount,
      };
    });

    // Unread notifications
    const unreadNotificationsCount = state.notifications.filter((n) => !n.isRead).length;

    // Upcoming reminders
    const upcomingReminders = state.reminders
      .filter((r) => !r.isCompleted)
      .sort((a, b) => `${a.remindDate} ${a.remindTime}`.localeCompare(`${b.remindDate} ${b.remindTime}`))
      .slice(0, 5);

    return {
      totalTrackers,
      activeTrackers,
      dailyProgressPercent,
      tasksTotalCount,
      tasksCompletedToday,
      tasksScheduledToday,
      habitsTotalCount,
      habitsCompletedToday,
      goalsInProgress,
      goalsAchieved,
      studyHoursTotal,
      studyHoursThisWeek,
      fitnessSessionsTotal,
      fitnessCaloriesTotal,
      sleepAverageHours,
      totalIncome,
      totalExpenses,
      netSavings,
      memoriesTotalCount: (state.memories || []).length,
      weeklyActivityDays,
      unreadNotificationsCount,
      upcomingReminders,
    };
  }, [state]);

  return (
    <TrackingContext.Provider
      value={{
        state,
        authSession,
        login,
        logout,
        createTracker,
        updateTracker,
        deleteTracker,
        archiveTracker,
        restoreTracker,
        recordTrackerEntry,
        deleteTrackerEntry,
        addTask,
        updateTask,
        toggleTaskStatus,
        deleteTask,
        addHabit,
        updateHabit,
        toggleHabitDay,
        archiveHabit,
        deleteHabit,
        addGoal,
        updateGoal,
        toggleGoalMilestone,
        addGoalMilestone,
        deleteGoal,
        addStudySession,
        deleteStudySession,
        addFitnessActivity,
        deleteFitnessActivity,
        addSleepLog,
        deleteSleepLog,
        addNutritionLog,
        deleteNutritionLog,
        addFinanceTransaction,
        deleteFinanceTransaction,
        addJournalEntry,
        deleteJournalEntry,
        addNote,
        updateNote,
        deleteNote,
        addMemory,
        updateMemory,
        deleteMemory,
        toggleMemoryFavorite,
        autoMemoreAchievements,
        saveClientMemoryNow,
        exportClientMemory,
        importClientMemory,
        clientMemoryInfo,
        mongoStatus,
        checkMongoConnection,
        syncMongoNow,
        addTimeEntry,
        deleteTimeEntry,
        addReminder,
        toggleReminderComplete,
        snoozeReminder,
        deleteReminder,
        markNotificationAsRead,
        clearAllNotifications,
        triggerNotification,
        updateProfile,
        resetAllData,
        metrics,
      }}
    >
      {children}
    </TrackingContext.Provider>
  );
};

export const useTracking = () => {
  const context = useContext(TrackingContext);
  if (!context) {
    throw new Error('useTracking must be used within a TrackingProvider');
  }
  return context;
};
