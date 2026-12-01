import React, { useState } from 'react';
import {
  Sun,
  CheckCircle2,
  Circle,
  Repeat,
  Flame,
  Plus,
  Clock,
  Sparkles,
  Check,
} from 'lucide-react';
import { useTracking } from '../context/TrackingContext';
import { formatFriendlyDate, getTodayDateString } from '../lib/dateUtils';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { InputField } from '../components/ui/InputField';

export const MyDayView: React.FC = () => {
  const {
    state,
    metrics,
    addTask,
    toggleTaskStatus,
    toggleHabitDay,
    toggleReminderComplete,
    snoozeReminder,
  } = useTracking();

  const todayStr = getTodayDateString();
  const todayFriendly = formatFriendlyDate(todayStr);

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');

  const todayTasks = state.tasks.filter(
    (t) => t.dueDate === todayStr || (t.status === 'completed' && t.completedAt?.startsWith(todayStr))
  );

  const activeHabits = state.habits.filter((h) => h.status === 'active');

  const todayReminders = state.reminders.filter(
    (r) => r.remindDate === todayStr || (!r.isCompleted && r.remindDate <= todayStr)
  );

  const handleCreateTodayTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    addTask({
      title: taskTitle.trim(),
      projectName: 'Daily Focus',
      priority: 'high',
      status: 'todo',
      dueDate: todayStr,
    });
    setTaskTitle('');
    setIsTaskModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-light-primary-container/40 via-white to-brand-surface border border-light-outline-variant shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sun className="w-5 h-5 text-amber-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
                Daily Focus View
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-normal text-brand-text">
              My Day
            </h1>
            <p className="text-sm text-brand-text-secondary">{todayFriendly}</p>
          </div>

          <div className="flex items-center gap-4 bg-white p-3.5 rounded-xl border border-light-outline-variant shadow-xs">
            <div className="text-right">
              <span className="text-xs text-brand-text-secondary block">Today's Score</span>
              <span className="font-mono text-xl font-bold text-brand-primary">
                {metrics.dailyProgressPercent}%
              </span>
            </div>
            <div className="w-12 h-12 relative flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  stroke="#F1EFFF"
                  strokeWidth="3"
                  fill="transparent"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  stroke="#7655F5"
                  strokeWidth="3"
                  strokeDasharray="94.2"
                  strokeDashoffset={94.2 - (94.2 * metrics.dailyProgressPercent) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-500 ease-out"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Today's Tasks */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-brand-primary" />
              <h2 className="font-display text-lg text-brand-text">Tasks for Today</h2>
              <Badge variant="primary" size="sm">
                {todayTasks.filter((t) => t.status === 'completed').length}/{todayTasks.length}
              </Badge>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsTaskModalOpen(true)}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Add Task
            </Button>
          </div>

          {todayTasks.length === 0 ? (
            <Card variant="surface" className="text-center py-10">
              <p className="text-xs font-semibold text-brand-text">No tasks scheduled for today</p>
              <p className="text-[11px] text-brand-text-secondary mt-1">
                Plan your day by adding high-priority action items.
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsTaskModalOpen(true)}
                className="mt-4"
              >
                Add Your First Task
              </Button>
            </Card>
          ) : (
            <div className="space-y-2.5">
              {todayTasks.map((task) => {
                const isDone = task.status === 'completed';
                return (
                  <div
                    key={task.id}
                    className={`flex items-center justify-between p-3.5 rounded-xl border transition-all ${
                      isDone
                        ? 'bg-brand-surface/50 border-light-outline-variant/60 opacity-70'
                        : 'bg-white border-light-outline-variant hover:border-brand-primary shadow-xs'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <button
                        onClick={() => toggleTaskStatus(task.id)}
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                          isDone
                            ? 'bg-brand-primary border-brand-primary text-white'
                            : 'border-light-outline hover:border-brand-primary text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <div className="min-w-0">
                        <span
                          className={`text-sm font-medium block truncate ${
                            isDone ? 'line-through text-brand-text-secondary' : 'text-brand-text'
                          }`}
                        >
                          {task.title}
                        </span>
                        <span className="text-[11px] text-brand-text-secondary">
                          {task.projectName} • {task.priority}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Daily Habits & Streaks */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Repeat className="w-5 h-5 text-brand-primary" />
              <h2 className="font-display text-lg text-brand-text">Daily Habits</h2>
              <Badge variant="primary" size="sm">
                {metrics.habitsCompletedToday}/{activeHabits.length}
              </Badge>
            </div>
          </div>

          {activeHabits.length === 0 ? (
            <Card variant="surface" className="text-center py-10">
              <p className="text-xs font-semibold text-brand-text">No habits configured yet</p>
              <p className="text-[11px] text-brand-text-secondary mt-1">
                Create habits in the Habit Tracker to track daily consistency.
              </p>
            </Card>
          ) : (
            <div className="space-y-2.5">
              {activeHabits.map((habit) => {
                const isCompletedToday = state.habitLogs.some(
                  (l) => l.habitId === habit.id && l.completedDate === todayStr
                );
                return (
                  <div
                    key={habit.id}
                    className={`flex items-center justify-between p-3.5 rounded-xl border transition-all ${
                      isCompletedToday
                        ? 'bg-light-primary-container/20 border-brand-primary/40'
                        : 'bg-white border-light-outline-variant hover:border-brand-primary shadow-xs'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <button
                        onClick={() => toggleHabitDay(habit.id, todayStr)}
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                          isCompletedToday
                            ? 'bg-brand-primary border-brand-primary text-white shadow-xs'
                            : 'border-light-outline hover:border-brand-primary text-transparent'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <div className="min-w-0">
                        <span className="text-sm font-semibold text-brand-text block truncate">
                          {habit.name}
                        </span>
                        <span className="text-[11px] text-brand-text-secondary">
                          {habit.category}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-surface border border-light-outline-variant text-xs font-mono font-medium text-brand-text">
                      <Flame
                        className={`w-3.5 h-3.5 ${
                          habit.currentStreak > 0 ? 'text-amber-500 fill-amber-500' : 'text-slate-300'
                        }`}
                      />
                      <span>{habit.currentStreak}d</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Today's Reminders sub-block */}
          <div className="pt-4 space-y-3">
            <h3 className="font-display text-base text-brand-text flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-primary" />
              Reminders Today ({todayReminders.length})
            </h3>
            {todayReminders.length === 0 ? (
              <p className="text-xs text-brand-text-secondary bg-brand-surface p-3 rounded-lg border border-light-outline-variant">
                No active reminders for today.
              </p>
            ) : (
              <div className="space-y-2">
                {todayReminders.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-white border border-light-outline-variant text-xs"
                  >
                    <div>
                      <p className="font-semibold text-brand-text">{r.title}</p>
                      <p className="text-brand-text-secondary text-[11px]">{r.remindTime}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => snoozeReminder(r.id, 15)}
                        className="text-[11px] h-7 px-2"
                      >
                        Snooze
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleReminderComplete(r.id)}
                        className="text-[11px] h-7 px-2"
                      >
                        Done
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* QUICK ADD TASK MODAL */}
      <Modal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        title="Schedule Task for Today"
        subtitle="Keep your daily focus sharp and actionable."
      >
        <form onSubmit={handleCreateTodayTask} className="space-y-4">
          <InputField
            label="Task Name *"
            placeholder="e.g. Read 2 chapters of system design"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            autoFocus
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" type="button" onClick={() => setIsTaskModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Add to Today
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
