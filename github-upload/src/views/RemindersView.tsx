import React, { useState } from 'react';
import {
  Bell,
  Plus,
  Clock,
  Calendar,
  Repeat,
  Check,
  Trash2,
  Moon,
  Volume2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useTracking } from '../context/TrackingContext';
import { getTodayDateString } from '../lib/dateUtils';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { InputField } from '../components/ui/InputField';
import { SelectField } from '../components/ui/SelectField';

export const RemindersView: React.FC = () => {
  const {
    state,
    metrics,
    addReminder,
    toggleReminderComplete,
    snoozeReminder,
    deleteReminder,
    markNotificationAsRead,
    clearAllNotifications,
    triggerNotification,
  } = useTracking();

  const [activeTab, setActiveTab] = useState<'reminders' | 'notifications'>('reminders');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [remindDate, setRemindDate] = useState(getTodayDateString());
  const [remindTime, setRemindTime] = useState('09:00');
  const [repeatRule, setRepeatRule] = useState<'none' | 'daily' | 'weekly' | 'monthly'>('daily');
  const [relatedType, setRelatedType] = useState<'general' | 'task' | 'habit' | 'tracker'>('general');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addReminder({
      title: title.trim(),
      description: description.trim() || undefined,
      remindDate: remindDate || getTodayDateString(),
      remindTime: remindTime || '09:00',
      repeatRule,
      status: 'pending',
      relatedEntityType: relatedType,
    });
    setTitle('');
    setDescription('');
    setIsModalOpen(false);
  };

  const handleRequestBrowserPermission = async () => {
    if ('Notification' in window) {
      const res = await Notification.requestPermission();
      if (res === 'granted') {
        triggerNotification('Browser Alerts Enabled', 'You will now receive desktop notifications for reminders!', 'system');
      }
    }
  };

  const activeReminders = state.reminders.filter((r) => !r.isCompleted);
  const completedReminders = state.reminders.filter((r) => r.isCompleted);

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-brand-primary" />
            <h1 className="font-display text-2xl font-normal text-brand-text">
              Reminders & Notifications
            </h1>
          </div>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            Configure time-based alerts, repetition schedules, and quiet hours.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {typeof window !== 'undefined' && 'Notification' in window && Notification.permission !== 'granted' && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleRequestBrowserPermission}
            >
              Enable Browser Alerts
            </Button>
          )}
          <Button
            variant="primary"
            size="md"
            onClick={() => setIsModalOpen(true)}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            New Reminder
          </Button>
        </div>
      </div>

      {/* Switcher & Quiet hours info banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 border border-light-outline-variant bg-white p-1 rounded-xl shadow-2xs w-fit">
          <button
            onClick={() => setActiveTab('reminders')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'reminders'
                ? 'bg-light-primary-container text-light-on-primary-container shadow-2xs'
                : 'text-brand-text-secondary hover:text-brand-text'
            }`}
          >
            <Clock className="w-4 h-4" />
            Active Reminders ({activeReminders.length})
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'notifications'
                ? 'bg-light-primary-container text-light-on-primary-container shadow-2xs'
                : 'text-brand-text-secondary hover:text-brand-text'
            }`}
          >
            <Bell className="w-4 h-4" />
            Notifications Center ({metrics.unreadNotificationsCount} unread)
          </button>
        </div>

        {state.profile.notificationPreferences.quietHoursEnabled && (
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-brand-surface border border-light-outline-variant text-xs text-brand-text-secondary">
            <Moon className="w-4 h-4 text-brand-secondary" />
            <span>
              Quiet Hours Active: {state.profile.notificationPreferences.quietHoursStart} –{' '}
              {state.profile.notificationPreferences.quietHoursEnd}
            </span>
          </div>
        )}
      </div>

      {/* TAB 1: REMINDERS */}
      {activeTab === 'reminders' && (
        <div className="space-y-6">
          {/* Active Reminders List */}
          <div className="p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs space-y-4">
            <h3 className="font-display text-lg font-normal text-brand-text">
              Pending Reminders ({activeReminders.length})
            </h3>

            {activeReminders.length === 0 ? (
              <div className="py-12 text-center text-xs text-brand-text-secondary">
                <Clock className="w-8 h-8 text-brand-text-secondary/50 mx-auto mb-2" />
                <p>No pending reminders scheduled.</p>
                <p className="mt-1 text-[11px] text-brand-text-secondary/70">
                  Set alerts for important deadlines, daily habits, or review routines.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsModalOpen(true)}
                  className="mt-3"
                >
                  Create Your First Reminder
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {activeReminders.map((r) => (
                  <div
                    key={r.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-brand-surface border border-light-outline-variant hover:border-brand-primary/40 transition-colors gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleReminderComplete(r.id)}
                        className="mt-0.5 w-5 h-5 rounded-md border border-light-outline-variant hover:border-brand-primary flex items-center justify-center shrink-0 text-transparent hover:text-brand-primary"
                        title="Mark Completed"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-brand-text">{r.title}</span>
                          <Badge variant="lavender" size="sm">
                            {r.repeatRule === 'none' ? 'One time' : `Repeats ${r.repeatRule}`}
                          </Badge>
                          {r.isSnoozed && (
                            <Badge variant="warning" size="sm">
                              Snoozed
                            </Badge>
                          )}
                        </div>
                        {r.description && (
                          <p className="text-xs text-brand-text-secondary">{r.description}</p>
                        )}
                        <div className="flex items-center gap-3 text-[11px] text-brand-text-secondary">
                          <span className="flex items-center gap-1 font-mono font-medium">
                            <Clock className="w-3.5 h-3.5 text-brand-primary" />
                            {r.remindTime}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-brand-secondary" />
                            {r.remindDate}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => snoozeReminder(r.id, 15)}
                        className="text-xs h-8 px-2.5"
                      >
                        +15m
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => snoozeReminder(r.id, 60)}
                        className="text-xs h-8 px-2.5"
                      >
                        +1h
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => toggleReminderComplete(r.id)}
                        className="text-xs h-8 px-3"
                      >
                        Done
                      </Button>
                      <button
                        onClick={() => deleteReminder(r.id)}
                        className="p-1.5 rounded-lg text-brand-text-secondary hover:text-error"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Completed Reminders Archive */}
          {completedReminders.length > 0 && (
            <div className="p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs space-y-3">
              <h3 className="font-display text-base font-normal text-brand-text text-brand-text-secondary">
                Completed Reminders ({completedReminders.length})
              </h3>
              <div className="space-y-2 opacity-60">
                {completedReminders.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-brand-surface/40 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      <span className="line-through text-brand-text-secondary">{r.title}</span>
                    </div>
                    <button
                      onClick={() => deleteReminder(r.id)}
                      className="p-1 rounded text-brand-text-secondary hover:text-error"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: NOTIFICATIONS CENTER */}
      {activeTab === 'notifications' && (
        <div className="p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-normal text-brand-text">
              Notification Inbox ({state.notifications.length})
            </h3>
            {state.notifications.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearAllNotifications}>
                Clear All
              </Button>
            )}
          </div>

          {state.notifications.length === 0 ? (
            <div className="py-12 text-center text-xs text-brand-text-secondary">
              <Bell className="w-8 h-8 text-brand-text-secondary/50 mx-auto mb-2" />
              <p>Inbox is clean and empty.</p>
              <p className="mt-1 text-[11px] text-brand-text-secondary/70">
                Alerts from reminders, milestone achievements, and streaks will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {state.notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => markNotificationAsRead(n.id)}
                  className={`flex items-start justify-between p-3.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                    n.isRead
                      ? 'bg-brand-surface/40 border-light-outline-variant/60 text-brand-text-secondary'
                      : 'bg-light-primary-container/20 border-brand-primary/30 font-medium text-brand-text'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      {!n.isRead && <span className="w-2 h-2 rounded-full bg-brand-primary" />}
                      <span className="font-semibold">{n.title}</span>
                    </div>
                    <p className="text-[11px] text-brand-text-secondary">{n.message}</p>
                    <span className="text-[10px] text-brand-text-secondary/60">
                      {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} •{' '}
                      {new Date(n.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* CREATE REMINDER MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Schedule Reminder"
        subtitle="Set an alert with custom time and repetition."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <InputField
            label="Reminder Title *"
            placeholder="e.g. Complete workout session, Drink water, Weekly review"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
          <InputField
            label="Notes / Instructions"
            placeholder="Details or checklist..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Date"
              type="date"
              value={remindDate}
              onChange={(e) => setRemindDate(e.target.value)}
            />
            <InputField
              label="Time *"
              type="time"
              value={remindTime}
              onChange={(e) => setRemindTime(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <SelectField
              label="Repetition"
              value={repeatRule}
              onChange={(e) => setRepeatRule(e.target.value as any)}
              options={[
                { value: 'daily', label: 'Every Day (Daily)' },
                { value: 'weekly', label: 'Every Week (Weekly)' },
                { value: 'monthly', label: 'Every Month (Monthly)' },
                { value: 'none', label: 'One-Time Only' },
              ]}
            />
            <SelectField
              label="Related Module"
              value={relatedType}
              onChange={(e) => setRelatedType(e.target.value as any)}
              options={[
                { value: 'general', label: 'General Alert' },
                { value: 'task', label: 'Task Reminder' },
                { value: 'habit', label: 'Habit Reminder' },
                { value: 'tracker', label: 'Tracker Check-in' },
              ]}
            />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Reminder
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
