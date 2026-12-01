import React, { useState } from 'react';
import {
  Plus,
  CheckCircle2,
  Repeat,
  Target,
  GraduationCap,
  Dumbbell,
  Clock,
  Sparkles,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Check,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { useTracking } from '../context/TrackingContext';
import { formatFriendlyDate, getTodayDateString } from '../lib/dateUtils';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { InputField } from '../components/ui/InputField';
import { SelectField } from '../components/ui/SelectField';

interface DashboardViewProps {
  onOpenWizard: () => void;
  onNavigateTab: (tab: any) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onOpenWizard,
  onNavigateTab,
}) => {
  const {
    state,
    metrics,
    addTask,
    addHabit,
    toggleReminderComplete,
    snoozeReminder,
  } = useTracking();

  // Quick modals for dashboard actions
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskProject, setTaskProject] = useState('Personal');
  const [taskPriority, setTaskPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const [isHabitModalOpen, setIsHabitModalOpen] = useState(false);
  const [habitName, setHabitName] = useState('');
  const [habitCategory, setHabitCategory] = useState('Health & Wellness');

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    addTask({
      title: taskTitle.trim(),
      projectName: taskProject,
      priority: taskPriority,
      status: 'todo',
      dueDate: getTodayDateString(),
    });
    setTaskTitle('');
    setIsTaskModalOpen(false);
  };

  const handleCreateHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!habitName.trim()) return;
    addHabit({
      name: habitName.trim(),
      category: habitCategory,
      targetFrequencyDays: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
      targetCountPerDay: 1,
      status: 'active',
    });
    setHabitName('');
    setIsHabitModalOpen(false);
  };

  const todayFriendly = formatFriendlyDate(getTodayDateString());

  // Recent combined activities for history timeline
  const recentActivities = [
    ...state.tasks
      .filter((t) => t.status === 'completed' && t.completedAt)
      .map((t) => ({
        id: t.id,
        title: `Completed task: ${t.title}`,
        time: t.completedAt!,
        type: 'task',
        badge: 'Task',
      })),
    ...state.habitLogs.map((l) => {
      const h = state.habits.find((item) => item.id === l.habitId);
      return {
        id: l.id,
        title: `Logged habit: ${h ? h.name : 'Habit'}`,
        time: l.createdAt,
        type: 'habit',
        badge: 'Habit',
      };
    }),
    ...state.studySessions.map((s) => ({
      id: s.id,
      title: `Studied ${s.subject}: ${s.durationMinutes} mins`,
      time: s.createdAt,
      type: 'study',
      badge: 'Study',
    })),
    ...state.fitnessActivities.map((f) => ({
      id: f.id,
      title: `Fitness: ${f.activityType} (${f.durationMinutes}m, ${f.caloriesBurned} kcal)`,
      time: f.createdAt,
      type: 'fitness',
      badge: 'Fitness',
    })),
  ]
    .sort((a, b) => b.time.localeCompare(a.time))
    .slice(0, 6);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* 1. Welcome Hero Section */}
      <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-brand-surface via-white to-light-primary-container/30 border border-light-outline-variant shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
              {todayFriendly}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-normal text-brand-text">
              Good morning, {state.profile.displayName || 'Alex'}
            </h1>
            <p className="text-sm sm:text-base text-brand-text-secondary">
              Your journey starts here. Every great future begins with one step.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={onOpenWizard}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Create Your First Tracker
            </Button>
            <Button
              variant="outline"
              size="md"
              onClick={() => setIsTaskModalOpen(true)}
              leftIcon={<CheckCircle2 className="w-4 h-4 text-brand-primary" />}
            >
              Add Task
            </Button>
            <Button
              variant="outline"
              size="md"
              onClick={() => setIsHabitModalOpen(true)}
              leftIcon={<Repeat className="w-4 h-4 text-brand-primary" />}
            >
              Add Habit
            </Button>
          </div>
        </div>
      </div>

      {/* 2. Top Summary Grid: Daily Progress Hero & 5 Key Metric Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Daily Progress Card (4 cols) */}
        <div className="lg:col-span-4 flex flex-col justify-between p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
              Daily Progress
            </span>
            <Badge variant="primary" size="sm">
              Today
            </Badge>
          </div>

          <div className="my-6 flex items-center justify-center">
            {/* Circular Ring Gauge */}
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#F1EFFF"
                  strokeWidth="8"
                  fill="transparent"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#7655F5"
                  strokeWidth="8"
                  strokeDasharray="251.2"
                  strokeDashoffset={
                    251.2 - (251.2 * metrics.dailyProgressPercent) / 100
                  }
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="font-mono text-3xl font-bold text-brand-text">
                  {metrics.dailyProgressPercent}%
                </span>
                <span className="text-[11px] text-brand-text-secondary">Completed</span>
              </div>
            </div>
          </div>

          <div className="space-y-1.5 text-center">
            <p className="text-xs font-semibold text-brand-text">
              {metrics.tasksCompletedToday + metrics.habitsCompletedToday} of{' '}
              {metrics.tasksScheduledToday + metrics.habitsTotalCount} items done today
            </p>
            <p className="text-xs text-brand-text-secondary">
              {metrics.tasksScheduledToday + metrics.habitsTotalCount === 0
                ? 'Log your first action to build momentum.'
                : 'Keep going! Every completed entry builds your streak.'}
            </p>
          </div>
        </div>

        {/* 5 Metric Cards (8 cols) */}
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
          {/* Tasks */}
          <Card
            variant="surface"
            padding="md"
            hoverEffect
            onClick={() => onNavigateTab('tasks')}
            className="flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
                Tasks
              </span>
              <span className="p-2 rounded-lg bg-light-primary-container text-brand-primary">
                <CheckCircle2 className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-4">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-brand-text">
                {metrics.tasksCompletedToday}/{metrics.tasksTotalCount}
              </span>
              <p className="text-xs text-brand-text-secondary mt-1">
                {metrics.tasksScheduledToday} scheduled today
              </p>
            </div>
          </Card>

          {/* Habits */}
          <Card
            variant="surface"
            padding="md"
            hoverEffect
            onClick={() => onNavigateTab('habits')}
            className="flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
                Habits
              </span>
              <span className="p-2 rounded-lg bg-light-primary-container text-brand-primary">
                <Repeat className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-4">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-brand-text">
                {metrics.habitsCompletedToday}/{metrics.habitsTotalCount}
              </span>
              <p className="text-xs text-brand-text-secondary mt-1">
                {metrics.habitsTotalCount} active routines
              </p>
            </div>
          </Card>

          {/* Goals */}
          <Card
            variant="surface"
            padding="md"
            hoverEffect
            onClick={() => onNavigateTab('goals')}
            className="flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
                Goals
              </span>
              <span className="p-2 rounded-lg bg-light-primary-container text-brand-primary">
                <Target className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-4">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-brand-text">
                {metrics.goalsInProgress}
              </span>
              <p className="text-xs text-brand-text-secondary mt-1">
                {metrics.goalsAchieved} achieved
              </p>
            </div>
          </Card>

          {/* Study */}
          <Card
            variant="surface"
            padding="md"
            hoverEffect
            onClick={() => onNavigateTab('study')}
            className="flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
                Study
              </span>
              <span className="p-2 rounded-lg bg-light-primary-container text-brand-primary">
                <GraduationCap className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-4">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-brand-text">
                {metrics.studyHoursTotal}h
              </span>
              <p className="text-xs text-brand-text-secondary mt-1">
                {metrics.studyHoursThisWeek}h logged this week
              </p>
            </div>
          </Card>

          {/* Fitness */}
          <Card
            variant="surface"
            padding="md"
            hoverEffect
            onClick={() => onNavigateTab('fitness')}
            className="flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
                Fitness
              </span>
              <span className="p-2 rounded-lg bg-light-primary-container text-brand-primary">
                <Dumbbell className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-4">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-brand-text">
                {metrics.fitnessSessionsTotal}
              </span>
              <p className="text-xs text-brand-text-secondary mt-1">
                {metrics.fitnessCaloriesTotal} kcal burned
              </p>
            </div>
          </Card>

          {/* Active Trackers */}
          <Card
            variant="surface"
            padding="md"
            hoverEffect
            onClick={onOpenWizard}
            className="flex flex-col justify-between bg-gradient-to-br from-light-primary-container/20 to-white"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
                Life Trackers
              </span>
              <span className="p-2 rounded-lg bg-brand-primary text-white">
                <Sparkles className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-4">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-brand-text">
                {metrics.activeTrackers}
              </span>
              <p className="text-xs text-brand-text-secondary mt-1">
                + New custom tracker
              </p>
            </div>
          </Card>
        </div>
      </div>

      {/* 3. Middle Section: Weekly Activity Chart & Upcoming Reminders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Weekly Activity Chart (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display text-lg font-normal text-brand-text">
                Weekly Activity
              </h3>
              <p className="text-xs text-brand-text-secondary">
                Recorded sessions across all active trackers ({metrics.weeklyActivityDays.reduce((s, d) => s + d.count, 0)} sessions)
              </p>
            </div>
            <Badge variant="neutral" size="sm">
              Mon - Sun
            </Badge>
          </div>

          <div className="h-56 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics.weeklyActivityDays} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis
                  dataKey="shortDay"
                  stroke="#77778A"
                  fontSize={12}
                  tickLine={false}
                  axisLine={{ stroke: '#E2E0F6' }}
                />
                <YAxis
                  stroke="#77778A"
                  fontSize={12}
                  tickLine={false}
                  axisLine={{ stroke: '#E2E0F6' }}
                  allowDecimals={false}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-brand-text text-white text-xs px-3 py-1.5 rounded-lg shadow-lg">
                          <p className="font-semibold">{payload[0].payload.day}</p>
                          <p>{payload[0].value} completed sessions</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {metrics.weeklyActivityDays.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.count > 0 ? '#7655F5' : '#E2E0F6'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p className="text-[11px] text-brand-text-secondary mt-3 border-t border-light-outline-variant/60 pt-3">
            Activity bars populate automatically from your real completed logs.
          </p>
        </div>

        {/* Upcoming Reminders (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display text-lg font-normal text-brand-text">
              Upcoming Reminders
            </h3>
            <button
              onClick={() => onNavigateTab('reminders')}
              className="text-xs text-brand-primary font-medium hover:underline flex items-center gap-1"
            >
              View all <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="flex-1 space-y-2.5">
            {metrics.upcomingReminders.length === 0 ? (
              <div className="h-44 flex flex-col items-center justify-center text-center p-4 rounded-xl bg-brand-surface/60 border border-dashed border-light-outline-variant">
                <Clock className="w-7 h-7 text-brand-text-secondary/60 mb-2" />
                <p className="text-xs font-semibold text-brand-text">No upcoming reminders</p>
                <p className="text-[11px] text-brand-text-secondary mt-0.5">
                  Set a reminder for tasks or habits to stay on track.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onNavigateTab('reminders')}
                  className="mt-3 text-xs"
                >
                  Create Reminder
                </Button>
              </div>
            ) : (
              metrics.upcomingReminders.map((reminder) => (
                <div
                  key={reminder.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-brand-surface border border-light-outline-variant hover:border-brand-primary/40 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      onClick={() => toggleReminderComplete(reminder.id)}
                      className="w-5 h-5 rounded-full border border-light-outline-variant hover:border-brand-primary flex items-center justify-center shrink-0 text-transparent hover:text-brand-primary"
                    >
                      <Check className="w-3 h-3" />
                    </button>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-brand-text truncate">
                        {reminder.title}
                      </p>
                      <p className="text-[11px] text-brand-text-secondary">
                        {reminder.remindTime} • {reminder.repeatRule}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => snoozeReminder(reminder.id, 15)}
                    className="text-[11px] px-2 h-7"
                  >
                    Snooze
                  </Button>
                </div>
              ))
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-light-outline-variant/60 flex items-center justify-between text-xs text-brand-text-secondary">
            <span>Quiet Hours: {state.profile.notificationPreferences.quietHoursEnabled ? 'Active' : 'Off'}</span>
            <span className="capitalize">{state.profile.notificationPreferences.sound ? 'Sound On' : 'Silent'}</span>
          </div>
        </div>
      </div>

      {/* 4. Bottom Row: Life Progress Overview & Recent Activities History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Life Progress Overview (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-normal text-brand-text">
              Life Progress Overview
            </h3>
            <span className="font-mono text-base font-bold text-brand-primary">
              {metrics.activeTrackers === 0 ? '0%' : `${metrics.dailyProgressPercent}%`}
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-medium mb-1.5">
                <span className="text-brand-text">Productivity (Tasks & Goals)</span>
                <span className="font-mono text-brand-text-secondary">
                  {metrics.tasksTotalCount > 0
                    ? Math.round((metrics.tasksCompletedToday / metrics.tasksTotalCount) * 100)
                    : 0}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-brand-surface overflow-hidden border border-light-outline-variant/40">
                <div
                  className="h-full bg-brand-primary rounded-full transition-all duration-500"
                  style={{
                    width: `${
                      metrics.tasksTotalCount > 0
                        ? Math.round((metrics.tasksCompletedToday / metrics.tasksTotalCount) * 100)
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium mb-1.5">
                <span className="text-brand-text">Wellness (Habits, Fitness & Sleep)</span>
                <span className="font-mono text-brand-text-secondary">
                  {metrics.habitsTotalCount > 0
                    ? Math.round((metrics.habitsCompletedToday / metrics.habitsTotalCount) * 100)
                    : 0}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-brand-surface overflow-hidden border border-light-outline-variant/40">
                <div
                  className="h-full bg-brand-secondary rounded-full transition-all duration-500"
                  style={{
                    width: `${
                      metrics.habitsTotalCount > 0
                        ? Math.round((metrics.habitsCompletedToday / metrics.habitsTotalCount) * 100)
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium mb-1.5">
                <span className="text-brand-text">Growth (Study & Journaling)</span>
                <span className="font-mono text-brand-text-secondary">
                  {metrics.studyHoursTotal > 0 ? Math.min(100, Math.round(metrics.studyHoursTotal * 10)) : 0}%
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-brand-surface overflow-hidden border border-light-outline-variant/40">
                <div
                  className="h-full bg-brand-accent rounded-full transition-all duration-500"
                  style={{
                    width: `${
                      metrics.studyHoursTotal > 0 ? Math.min(100, Math.round(metrics.studyHoursTotal * 10)) : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>

          <p className="text-[11px] text-brand-text-secondary mt-5 pt-3 border-t border-light-outline-variant/60">
            {metrics.activeTrackers === 0
              ? 'No active life domains yet. Productivity, Wellness, and Growth metrics appear here once activated.'
              : 'Keep logging your actions daily to balance and raise your life progress.'}
          </p>
        </div>

        {/* Recent Activities History (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-normal text-brand-text">
              Recent Activities History
            </h3>
            <Badge variant="neutral" size="sm">
              Real Activity Only
            </Badge>
          </div>

          {recentActivities.length === 0 ? (
            <div className="h-48 flex flex-col items-center justify-center text-center p-4 rounded-xl bg-brand-surface/40 border border-dashed border-light-outline-variant">
              <TrendingUp className="w-8 h-8 text-brand-text-secondary/50 mb-2" />
              <p className="text-xs font-semibold text-brand-text">Your activity timeline is empty</p>
              <p className="text-[11px] text-brand-text-secondary mt-0.5 max-w-sm">
                Complete a task, log a habit, or start a tracker session to see your timeline grow.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentActivities.map((act) => (
                <div
                  key={act.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-brand-surface/60 border border-light-outline-variant text-xs"
                >
                  <div className="flex items-center gap-3">
                    <Badge variant="primary" size="sm">
                      {act.badge}
                    </Badge>
                    <span className="font-medium text-brand-text">{act.title}</span>
                  </div>
                  <span className="text-brand-text-secondary font-mono text-[11px]">
                    {new Date(act.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* QUICK ADD TASK MODAL */}
      <Modal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        title="Add New Task"
        subtitle="Quickly schedule an actionable item for today."
      >
        <form onSubmit={handleCreateTask} className="space-y-4">
          <InputField
            label="Task Title *"
            placeholder="e.g. Finish UX wireframes"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            autoFocus
          />
          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Project"
              value={taskProject}
              onChange={(e) => setTaskProject(e.target.value)}
            />
            <SelectField
              label="Priority"
              value={taskPriority}
              onChange={(e) => setTaskPriority(e.target.value as any)}
              options={[
                { value: 'low', label: 'Low Priority' },
                { value: 'medium', label: 'Medium Priority' },
                { value: 'high', label: 'High Priority' },
              ]}
            />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsTaskModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Task
            </Button>
          </div>
        </form>
      </Modal>

      {/* QUICK ADD HABIT MODAL */}
      <Modal
        isOpen={isHabitModalOpen}
        onClose={() => setIsHabitModalOpen(false)}
        title="Add New Habit"
        subtitle="Start tracking a daily routine with real-date streak counting."
      >
        <form onSubmit={handleCreateHabit} className="space-y-4">
          <InputField
            label="Habit Name *"
            placeholder="e.g. Drink 2L water, Morning meditation"
            value={habitName}
            onChange={(e) => setHabitName(e.target.value)}
            autoFocus
          />
          <SelectField
            label="Category"
            value={habitCategory}
            onChange={(e) => setHabitCategory(e.target.value)}
            options={[
              { value: 'Health & Wellness', label: 'Health & Wellness' },
              { value: 'Productivity', label: 'Productivity' },
              { value: 'Mindset', label: 'Mindset' },
              { value: 'Fitness', label: 'Fitness' },
            ]}
          />
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsHabitModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Habit
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
