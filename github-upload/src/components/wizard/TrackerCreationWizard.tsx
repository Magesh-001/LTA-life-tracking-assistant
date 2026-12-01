import React, { useState } from 'react';
import {
  Repeat,
  CheckCircle2,
  Target,
  GraduationCap,
  Dumbbell,
  Moon,
  Utensils,
  Wallet,
  Timer,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Check,
  Bell,
  Calendar,
  X,
} from 'lucide-react';
import { TrackerCategory, TrackerFrequency } from '../../types';
import { useTracking } from '../../context/TrackingContext';
import { getTodayDateString } from '../../lib/dateUtils';
import { Button } from '../ui/Button';
import { InputField } from '../ui/InputField';
import { SelectField } from '../ui/SelectField';
import { Badge } from '../ui/Badge';

interface TrackerCreationWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onTrackerCreated?: () => void;
}

export const TrackerCreationWizard: React.FC<TrackerCreationWizardProps> = ({
  isOpen,
  onClose,
  onTrackerCreated,
}) => {
  const { createTracker, addReminder } = useTracking();

  const [step, setStep] = useState<number>(1);
  const totalSteps = 7;

  // Form state
  const [category, setCategory] = useState<TrackerCategory>('habit');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [targetValue, setTargetValue] = useState<number>(1);
  const [unit, setUnit] = useState('times');
  const [frequency, setFrequency] = useState<TrackerFrequency>('daily');
  const [startDate, setStartDate] = useState(getTodayDateString());
  const [deadline, setDeadline] = useState('');
  const [enableReminder, setEnableReminder] = useState(true);
  const [reminderTime, setReminderTime] = useState('09:00');
  const [reminderRepeat, setReminderRepeat] = useState<'none' | 'daily' | 'weekly' | 'monthly'>('daily');

  if (!isOpen) return null;

  const categories = [
    { id: 'habit' as TrackerCategory, title: 'Habit', subtitle: 'Daily routines & streaks', icon: <Repeat className="w-5 h-5 text-brand-primary" /> },
    { id: 'task' as TrackerCategory, title: 'Tasks', subtitle: 'Actionable to-dos & projects', icon: <CheckCircle2 className="w-5 h-5 text-brand-primary" /> },
    { id: 'goal' as TrackerCategory, title: 'Goal', subtitle: 'Target milestones & vision', icon: <Target className="w-5 h-5 text-brand-primary" /> },
    { id: 'study' as TrackerCategory, title: 'Study', subtitle: 'Subjects, courses & reading', icon: <GraduationCap className="w-5 h-5 text-brand-primary" /> },
    { id: 'fitness' as TrackerCategory, title: 'Fitness', subtitle: 'Workouts, runs & calories', icon: <Dumbbell className="w-5 h-5 text-brand-primary" /> },
    { id: 'sleep' as TrackerCategory, title: 'Sleep', subtitle: 'Nightly sleep & recovery', icon: <Moon className="w-5 h-5 text-brand-primary" /> },
    { id: 'nutrition' as TrackerCategory, title: 'Nutrition', subtitle: 'Meals, calories & water', icon: <Utensils className="w-5 h-5 text-brand-primary" /> },
    { id: 'finance' as TrackerCategory, title: 'Finance', subtitle: 'Savings, income & expenses', icon: <Wallet className="w-5 h-5 text-brand-primary" /> },
    { id: 'time' as TrackerCategory, title: 'Time Tracking', subtitle: 'Focus sessions & projects', icon: <Timer className="w-5 h-5 text-brand-primary" /> },
    { id: 'journal' as TrackerCategory, title: 'Journal', subtitle: 'Daily reflections & mood', icon: <BookOpen className="w-5 h-5 text-brand-primary" /> },
  ];

  const handleNext = () => {
    if (step === 2 && !name.trim()) return;
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleFinish = () => {
    if (!name.trim()) return;

    // Create tracker
    const newTracker = createTracker({
      name: name.trim(),
      description: description.trim() || undefined,
      category,
      icon: category,
      color: '#7655F5',
      targetValue: Number(targetValue) || 1,
      unit: unit || 'times',
      frequency,
      startDate: startDate || getTodayDateString(),
      deadline: deadline || undefined,
      status: 'active',
    });

    // Optionally schedule reminder
    if (enableReminder) {
      addReminder({
        title: `Track: ${name.trim()}`,
        description: `Scheduled reminder for ${name}`,
        remindDate: startDate || getTodayDateString(),
        remindTime: reminderTime,
        repeatRule: reminderRepeat,
        status: 'pending',
        relatedEntityType: 'tracker',
        relatedEntityId: newTracker.id,
      });
    }

    if (onTrackerCreated) {
      onTrackerCreated();
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-brand-text/30 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Surface */}
      <div className="relative w-full max-w-2xl bg-white rounded-2xl border border-light-outline-variant shadow-2xl z-10 overflow-hidden animate-in fade-in zoom-in-95">
        {/* Wizard Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-light-outline-variant bg-brand-surface/40">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
                Step {step} of {totalSteps}
              </span>
              <Badge variant="lavender" size="sm">
                Zero-Start Setup
              </Badge>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-normal text-brand-text mt-1">
              {step === 1 && 'Select a tracker category'}
              {step === 2 && 'Name your tracker'}
              {step === 3 && 'Define your target'}
              {step === 4 && 'Set frequency'}
              {step === 5 && 'Choose start date and deadline'}
              {step === 6 && 'Configure smart reminders'}
              {step === 7 && 'Review & Activate'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-brand-text-secondary hover:text-brand-text hover:bg-white border border-transparent hover:border-light-outline-variant transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-light-outline-variant/40 h-1">
          <div
            className="bg-brand-primary h-1 transition-all duration-300"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>

        {/* Wizard Step Body */}
        <div className="p-6 max-h-[65vh] overflow-y-auto">
          {/* STEP 1: CATEGORY */}
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-sm text-brand-text-secondary">
                Choose what life domain you want to track. Counters start at zero and grow with your real entries.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {categories.map((cat) => {
                  const isSelected = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id)}
                      className={`flex items-start gap-3.5 p-3.5 rounded-xl text-left border-2 transition-all ${
                        isSelected
                          ? 'border-brand-primary bg-light-primary-container/30 shadow-xs'
                          : 'border-light-outline-variant bg-white hover:border-brand-primary/50 hover:bg-brand-surface'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-lg bg-light-primary-container flex items-center justify-center shrink-0">
                        {cat.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-brand-text">{cat.title}</div>
                        <div className="text-xs text-brand-text-secondary truncate">{cat.subtitle}</div>
                      </div>
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-brand-primary text-white flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: NAME & DESCRIPTION */}
          {step === 2 && (
            <div className="space-y-5">
              <p className="text-sm text-brand-text-secondary">
                Give your new tracker an inspiring and specific title.
              </p>
              <InputField
                label="Tracker Name *"
                placeholder="e.g., Deep Work Focus, Morning Run, Read Books"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoFocus
                error={step === 2 && !name.trim() ? 'Tracker name is required' : undefined}
              />
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
                  Description (optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Why is this tracker important to you? What is your strategy?"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-3 rounded-lg bg-white border border-light-outline-variant text-sm text-brand-text placeholder:text-brand-text-secondary/60 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 focus:outline-none transition-all resize-none"
                />
              </div>
            </div>
          )}

          {/* STEP 3: TARGET & UNIT */}
          {step === 3 && (
            <div className="space-y-5">
              <p className="text-sm text-brand-text-secondary">
                Define the quantity you aim for per frequency cycle.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="Target Value"
                  type="number"
                  min="1"
                  value={targetValue}
                  onChange={(e) => setTargetValue(Number(e.target.value))}
                />
                <SelectField
                  label="Unit"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  options={[
                    { value: 'times', label: 'Times / Sessions' },
                    { value: 'minutes', label: 'Minutes' },
                    { value: 'hours', label: 'Hours' },
                    { value: 'pages', label: 'Pages' },
                    { value: 'km', label: 'Kilometers' },
                    { value: 'miles', label: 'Miles' },
                    { value: 'calories', label: 'Calories' },
                    { value: 'usd', label: 'USD ($)' },
                    { value: 'items', label: 'Items' },
                  ]}
                />
              </div>
              <div className="p-4 rounded-xl bg-brand-surface border border-light-outline-variant text-xs text-brand-text-secondary">
                Your current value will start at <strong className="text-brand-text font-mono">0 {unit}</strong>. Progress will update automatically as you log entries.
              </div>
            </div>
          )}

          {/* STEP 4: FREQUENCY */}
          {step === 4 && (
            <div className="space-y-4">
              <p className="text-sm text-brand-text-secondary">
                How often do you want to track and evaluate this activity?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'daily', label: 'Daily', desc: 'Resets or accumulates every day' },
                  { id: 'weekly', label: 'Weekly', desc: 'Evaluated on a 7-day Monday-Sunday cycle' },
                  { id: 'monthly', label: 'Monthly', desc: 'Cumulative target for each calendar month' },
                  { id: 'custom', label: 'Flexible / Continuous', desc: 'Log whenever activity happens' },
                ].map((item) => {
                  const isSelected = frequency === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFrequency(item.id as TrackerFrequency)}
                      className={`flex flex-col p-4 rounded-xl text-left border-2 transition-all ${
                        isSelected
                          ? 'border-brand-primary bg-light-primary-container/30'
                          : 'border-light-outline-variant bg-white hover:border-brand-primary/50'
                      }`}
                    >
                      <span className="font-semibold text-sm text-brand-text">{item.label}</span>
                      <span className="text-xs text-brand-text-secondary mt-1">{item.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5: DATES */}
          {step === 5 && (
            <div className="space-y-5">
              <p className="text-sm text-brand-text-secondary">
                Set when tracking begins and an optional milestone deadline.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="Start Date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
                <InputField
                  label="Target Deadline (Optional)"
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                />
              </div>
              <div className="p-3.5 rounded-lg bg-light-primary-container/40 text-xs text-light-on-primary-container flex items-center gap-2">
                <Calendar className="w-4 h-4 shrink-0 text-brand-primary" />
                <span>Historical logs will be preserved indefinitely for analytics.</span>
              </div>
            </div>
          )}

          {/* STEP 6: SMART REMINDERS */}
          {step === 6 && (
            <div className="space-y-5">
              <div className="flex items-center justify-between p-4 rounded-xl bg-brand-surface border border-light-outline-variant">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-light-primary-container flex items-center justify-center text-brand-primary">
                    <Bell className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-brand-text">Enable Smart Reminders</h4>
                    <p className="text-xs text-brand-text-secondary">Receive in-app & browser alerts</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={enableReminder}
                  onChange={(e) => setEnableReminder(e.target.checked)}
                  className="w-5 h-5 rounded text-brand-primary focus:ring-brand-primary cursor-pointer"
                />
              </div>

              {enableReminder && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <InputField
                    label="Reminder Time"
                    type="time"
                    value={reminderTime}
                    onChange={(e) => setReminderTime(e.target.value)}
                  />
                  <SelectField
                    label="Repeat Frequency"
                    value={reminderRepeat}
                    onChange={(e) => setReminderRepeat(e.target.value as any)}
                    options={[
                      { value: 'daily', label: 'Every Day' },
                      { value: 'weekly', label: 'Once a Week' },
                      { value: 'monthly', label: 'Once a Month' },
                      { value: 'none', label: 'One Time Only' },
                    ]}
                  />
                </div>
              )}
            </div>
          )}

          {/* STEP 7: REVIEW & ACTIVATE */}
          {step === 7 && (
            <div className="space-y-5">
              <div className="p-5 rounded-xl border border-brand-primary/30 bg-gradient-to-br from-light-primary-container/30 to-white space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 rounded-lg bg-white shadow-xs text-brand-primary">
                      <Sparkles className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg text-brand-text">{name || 'Untitled Tracker'}</h3>
                      <p className="text-xs text-brand-text-secondary capitalize">{category} Tracker</p>
                    </div>
                  </div>
                  <Badge variant="primary" size="md">
                    Ready to Activate
                  </Badge>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-white/80 border border-light-outline-variant">
                    <span className="text-brand-text-secondary block">Initial Status</span>
                    <strong className="text-brand-text font-mono">0 {unit} (0%)</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/80 border border-light-outline-variant">
                    <span className="text-brand-text-secondary block">Target</span>
                    <strong className="text-brand-text font-mono">{targetValue} {unit}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/80 border border-light-outline-variant">
                    <span className="text-brand-text-secondary block">Frequency</span>
                    <strong className="text-brand-text capitalize">{frequency}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/80 border border-light-outline-variant">
                    <span className="text-brand-text-secondary block">Smart Reminder</span>
                    <strong className="text-brand-text">{enableReminder ? `${reminderTime} (${reminderRepeat})` : 'Disabled'}</strong>
                  </div>
                </div>

                {description && (
                  <p className="text-xs text-brand-text-secondary italic border-t border-light-outline-variant pt-2">
                    "{description}"
                  </p>
                )}
              </div>

              <div className="p-3.5 rounded-lg bg-brand-surface border border-light-outline-variant text-xs text-brand-text-secondary">
                💡 <strong>Zero-Start Guarantee:</strong> This tracker activates cleanly with zero pre-filled entries. All progress is calculated exclusively from your real inputs.
              </div>
            </div>
          )}
        </div>

        {/* Wizard Footer Controls */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-t border-light-outline-variant bg-brand-surface/40">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={handlePrev}
            disabled={step === 1}
            leftIcon={<ArrowLeft className="w-4 h-4" />}
          >
            Back
          </Button>

          {step < totalSteps ? (
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={handleNext}
              disabled={step === 2 && !name.trim()}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Continue
            </Button>
          ) : (
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={handleFinish}
              leftIcon={<Check className="w-4 h-4" />}
            >
              Activate Tracker
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
