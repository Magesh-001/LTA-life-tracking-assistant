import React, { useState } from 'react';
import {
  Repeat,
  Plus,
  Flame,
  Check,
  Calendar,
  Archive,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { useTracking } from '../context/TrackingContext';
import { getTodayDateString, formatDateToISO } from '../lib/dateUtils';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { InputField } from '../components/ui/InputField';
import { SelectField } from '../components/ui/SelectField';

export const HabitsView: React.FC = () => {
  const { state, addHabit, toggleHabitDay, archiveHabit, deleteHabit } = useTracking();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [habitName, setHabitName] = useState('');
  const [category, setCategory] = useState('Health & Wellness');

  const todayStr = getTodayDateString();

  // Generate last 7 days for the streak matrix
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const iso = formatDateToISO(d);
    const dayLabel = d.toLocaleDateString('en-US', { weekday: 'narrow' });
    const shortDate = d.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' });
    return { iso, dayLabel, shortDate, isToday: iso === todayStr };
  });

  const activeHabits = state.habits.filter((h) => h.status === 'active');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!habitName.trim()) return;
    addHabit({
      name: habitName.trim(),
      category,
      targetFrequencyDays: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
      targetCountPerDay: 1,
      status: 'active',
    });
    setHabitName('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <Repeat className="w-5 h-5 text-brand-primary" />
            <h1 className="font-display text-2xl font-normal text-brand-text">
              Habit Tracker
            </h1>
          </div>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            Build routines and maintain streaks calculated strictly from real dates. (Active: {activeHabits.length})
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => setIsModalOpen(true)}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          New Habit
        </Button>
      </div>

      {activeHabits.length === 0 ? (
        <Card variant="surface" className="text-center py-16">
          <Repeat className="w-10 h-10 text-brand-text-secondary/50 mx-auto mb-2" />
          <h3 className="font-display text-lg text-brand-text">No habits created yet</h3>
          <p className="text-xs text-brand-text-secondary mt-1 max-w-sm mx-auto">
            Zero-start state: build sustainable daily routines. Check off completed days to watch real streaks grow.
          </p>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsModalOpen(true)}
            className="mt-4"
          >
            Create Your First Habit
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {activeHabits.map((habit) => {
            return (
              <div
                key={habit.id}
                className="p-5 rounded-2xl bg-white border border-light-outline-variant hover:border-brand-primary/50 shadow-xs transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-display text-lg font-normal text-brand-text">
                        {habit.name}
                      </h3>
                      <Badge variant="lavender" size="sm">
                        {habit.category}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Real Current Streak */}
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container text-xs font-mono font-semibold">
                      <Flame className="w-4 h-4 text-brand-primary fill-brand-primary" />
                      <span>{habit.currentStreak} day streak</span>
                    </div>

                    {/* Longest Historical Streak */}
                    <div className="flex items-center gap-1 text-xs text-brand-text-secondary">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>Best: {habit.longestStreak}d</span>
                    </div>

                    <button
                      onClick={() => archiveHabit(habit.id)}
                      className="p-1.5 rounded-lg text-brand-text-secondary hover:text-brand-text hover:bg-brand-surface"
                      title="Archive Habit"
                    >
                      <Archive className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteHabit(habit.id)}
                      className="p-1.5 rounded-lg text-brand-text-secondary hover:text-error hover:bg-error-container/40"
                      title="Delete Habit"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 7-Day Matrix */}
                <div className="pt-2 border-t border-light-outline-variant/60">
                  <div className="flex items-center justify-between max-w-md mx-auto sm:mx-0 gap-2">
                    {last7Days.map((day) => {
                      const isCompleted = state.habitLogs.some(
                        (l) => l.habitId === habit.id && l.completedDate === day.iso
                      );
                      return (
                        <div key={day.iso} className="flex flex-col items-center gap-1.5">
                          <span
                            className={`text-[11px] font-medium ${
                              day.isToday ? 'text-brand-primary font-bold' : 'text-brand-text-secondary'
                            }`}
                          >
                            {day.dayLabel}
                          </span>

                          <button
                            type="button"
                            onClick={() => toggleHabitDay(habit.id, day.iso)}
                            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                              isCompleted
                                ? 'bg-brand-primary text-white shadow-xs scale-105'
                                : day.isToday
                                ? 'border-2 border-dashed border-brand-primary/60 hover:bg-light-primary-container/20 text-transparent'
                                : 'border border-light-outline-variant bg-brand-surface hover:border-brand-primary/40 text-transparent'
                            }`}
                            title={`${day.iso}: ${isCompleted ? 'Completed' : 'Not completed'} (Click to toggle)`}
                          >
                            <Check className="w-4 h-4" />
                          </button>

                          <span className="text-[10px] text-brand-text-secondary/70">
                            {day.shortDate}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* CREATE HABIT MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Habit"
        subtitle="Consistent daily habits create monumental compound growth."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <InputField
            label="Habit Name *"
            placeholder="e.g. 10 Minutes Meditation, Read 20 pages"
            value={habitName}
            onChange={(e) => setHabitName(e.target.value)}
            autoFocus
          />
          <SelectField
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={[
              { value: 'Health & Wellness', label: 'Health & Wellness' },
              { value: 'Productivity & Focus', label: 'Productivity & Focus' },
              { value: 'Fitness & Physical', label: 'Fitness & Physical' },
              { value: 'Learning & Mind', label: 'Learning & Mind' },
              { value: 'Mindfulness & Mental', label: 'Mindfulness & Mental' },
            ]}
          />
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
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
