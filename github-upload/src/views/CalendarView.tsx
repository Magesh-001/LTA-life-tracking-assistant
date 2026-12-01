import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  CheckCircle2,
  Repeat,
  GraduationCap,
  Dumbbell,
  Clock,
} from 'lucide-react';
import { useTracking } from '../context/TrackingContext';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { formatFriendlyDate } from '../lib/dateUtils';

export const CalendarView: React.FC = () => {
  const { state } = useTracking();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDateStr, setSelectedDateStr] = useState(
    new Date().toISOString().split('T')[0]
  );

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleToday = () => {
    const now = new Date();
    setCurrentDate(now);
    setSelectedDateStr(now.toISOString().split('T')[0]);
  };

  // Calendar matrix calculation
  const firstDayOfMonth = new Date(year, month, 1);
  const startingDayIndex = (firstDayOfMonth.getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days: { dateStr: string; dayNumber: number; isCurrentMonth: boolean }[] = [];

  // Previous month padding
  const prevMonthDays = new Date(year, month, 0).getDate();
  for (let i = startingDayIndex - 1; i >= 0; i--) {
    const d = prevMonthDays - i;
    const prevM = month === 0 ? 12 : month;
    const prevY = month === 0 ? year - 1 : year;
    const dateStr = `${prevY}-${String(prevM).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    days.push({ dateStr, dayNumber: d, isCurrentMonth: false });
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    days.push({ dateStr, dayNumber: d, isCurrentMonth: true });
  }

  // Next month padding to fill complete grid of 35 or 42 cells
  const remainingCells = 42 - days.length >= 7 ? 35 - days.length : 42 - days.length;
  for (let d = 1; d <= remainingCells; d++) {
    const nextM = month === 11 ? 1 : month + 2;
    const nextY = month === 11 ? year + 1 : year;
    const dateStr = `${nextY}-${String(nextM).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    days.push({ dateStr, dayNumber: d, isCurrentMonth: false });
  }

  // Aggregate logs for the selected date
  const selectedTasks = state.tasks.filter((t) => t.dueDate === selectedDateStr || t.completedAt?.startsWith(selectedDateStr));
  const selectedHabitLogs = state.habitLogs.filter((l) => l.completedDate === selectedDateStr);
  const selectedStudy = state.studySessions.filter((s) => s.sessionDate === selectedDateStr);
  const selectedFitness = state.fitnessActivities.filter((f) => f.activityDate === selectedDateStr);
  const selectedReminders = state.reminders.filter((r) => r.remindDate === selectedDateStr);

  const totalEntriesOnSelected =
    selectedTasks.length + selectedHabitLogs.length + selectedStudy.length + selectedFitness.length + selectedReminders.length;

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Calendar Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-light-primary-container text-brand-primary flex items-center justify-center">
            <CalendarIcon className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-normal text-brand-text">
              {monthNames[month]} {year}
            </h1>
            <p className="text-xs text-brand-text-secondary">Historical activities & scheduled events</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleToday}>
            Today
          </Button>
          <div className="flex items-center border border-light-outline-variant rounded-lg overflow-hidden bg-white">
            <button
              onClick={handlePrevMonth}
              className="p-2 hover:bg-brand-surface text-brand-text-secondary hover:text-brand-text transition-colors"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="w-px h-5 bg-light-outline-variant" />
            <button
              onClick={handleNextMonth}
              className="p-2 hover:bg-brand-surface text-brand-text-secondary hover:text-brand-text transition-colors"
              aria-label="Next month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Calendar Grid (8 cols) */}
        <div className="lg:col-span-8 p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
          {/* Day Name Headers */}
          <div className="grid grid-cols-7 gap-1 text-center mb-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
              <span key={d} className="text-xs font-semibold text-brand-text-secondary py-1">
                {d}
              </span>
            ))}
          </div>

          {/* Grid Cells */}
          <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
            {days.map((dayItem, idx) => {
              const isSelected = dayItem.dateStr === selectedDateStr;
              const isToday = dayItem.dateStr === new Date().toISOString().split('T')[0];

              // Check if any real records exist for this day
              const dayTasks = state.tasks.filter((t) => t.dueDate === dayItem.dateStr || t.completedAt?.startsWith(dayItem.dateStr));
              const dayHabits = state.habitLogs.filter((l) => l.completedDate === dayItem.dateStr);
              const dayStudy = state.studySessions.filter((s) => s.sessionDate === dayItem.dateStr);
              const dayFit = state.fitnessActivities.filter((f) => f.activityDate === dayItem.dateStr);
              const hasActivity = dayTasks.length > 0 || dayHabits.length > 0 || dayStudy.length > 0 || dayFit.length > 0;

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedDateStr(dayItem.dateStr)}
                  className={`min-h-[64px] sm:min-h-[76px] p-1.5 sm:p-2 rounded-xl text-left border flex flex-col justify-between transition-all ${
                    isSelected
                      ? 'border-brand-primary bg-light-primary-container/30 ring-2 ring-brand-primary/20 shadow-xs'
                      : isToday
                      ? 'border-brand-primary/40 bg-brand-surface'
                      : dayItem.isCurrentMonth
                      ? 'border-light-outline-variant/60 bg-white hover:bg-brand-surface hover:border-brand-primary/40'
                      : 'border-transparent bg-brand-surface/20 text-brand-text-secondary/40'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`text-xs sm:text-sm font-medium ${
                        isToday
                          ? 'w-6 h-6 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold text-xs'
                          : dayItem.isCurrentMonth
                          ? 'text-brand-text'
                          : 'text-brand-text-secondary/50'
                      }`}
                    >
                      {dayItem.dayNumber}
                    </span>
                    {hasActivity && (
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                    )}
                  </div>

                  {/* Micro indicator pills */}
                  <div className="flex items-center gap-1 mt-1">
                    {dayTasks.length > 0 && (
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500" title={`${dayTasks.length} tasks`} />
                    )}
                    {dayHabits.length > 0 && (
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary" title={`${dayHabits.length} habits`} />
                    )}
                    {dayStudy.length > 0 && (
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" title={`${dayStudy.length} study sessions`} />
                    )}
                    {dayFit.length > 0 && (
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" title={`${dayFit.length} fitness activities`} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Date Inspector Sidebar (4 cols) */}
        <div className="lg:col-span-4 p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs flex flex-col justify-between">
          <div>
            <div className="border-b border-light-outline-variant pb-3 mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
                Day Inspector
              </span>
              <h2 className="font-display text-lg font-normal text-brand-text mt-0.5">
                {formatFriendlyDate(selectedDateStr)}
              </h2>
              <p className="text-xs text-brand-text-secondary mt-0.5">
                {totalEntriesOnSelected} recorded items for this day
              </p>
            </div>

            {totalEntriesOnSelected === 0 ? (
              <div className="py-12 text-center text-xs text-brand-text-secondary">
                <p>No activity logs recorded on this date.</p>
                <p className="mt-1 text-[11px] text-brand-text-secondary/70">
                  Select a date with activity dots to review detailed entries.
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
                {/* Tasks */}
                {selectedTasks.map((t) => (
                  <div key={t.id} className="p-2.5 rounded-lg bg-brand-surface border border-light-outline-variant text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-primary" />
                      <span className={t.status === 'completed' ? 'line-through text-brand-text-secondary' : 'text-brand-text'}>
                        {t.title}
                      </span>
                    </div>
                    <Badge variant={t.status === 'completed' ? 'success' : 'neutral'} size="sm">
                      {t.status}
                    </Badge>
                  </div>
                ))}

                {/* Habits */}
                {selectedHabitLogs.map((h) => {
                  const habitItem = state.habits.find((item) => item.id === h.habitId);
                  return (
                    <div key={h.id} className="p-2.5 rounded-lg bg-light-primary-container/20 border border-brand-accent/40 text-xs flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Repeat className="w-4 h-4 text-brand-primary" />
                        <span className="text-brand-text font-medium">{habitItem ? habitItem.name : 'Habit'}</span>
                      </div>
                      <Badge variant="primary" size="sm">
                        Logged
                      </Badge>
                    </div>
                  );
                })}

                {/* Study */}
                {selectedStudy.map((s) => (
                  <div key={s.id} className="p-2.5 rounded-lg bg-brand-surface border border-light-outline-variant text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-amber-500" />
                      <span className="text-brand-text">{s.subject} ({s.durationMinutes}m)</span>
                    </div>
                    <span className="text-brand-text-secondary text-[11px]">Study</span>
                  </div>
                ))}

                {/* Fitness */}
                {selectedFitness.map((f) => (
                  <div key={f.id} className="p-2.5 rounded-lg bg-brand-surface border border-light-outline-variant text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Dumbbell className="w-4 h-4 text-rose-500" />
                      <span className="text-brand-text">{f.activityType} ({f.durationMinutes}m)</span>
                    </div>
                    <span className="text-brand-text-secondary text-[11px]">{f.caloriesBurned} kcal</span>
                  </div>
                ))}

                {/* Reminders */}
                {selectedReminders.map((r) => (
                  <div key={r.id} className="p-2.5 rounded-lg bg-brand-surface border border-light-outline-variant text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-brand-primary" />
                      <span className="text-brand-text">{r.title}</span>
                    </div>
                    <span className="text-brand-text-secondary text-[11px]">{r.remindTime}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
