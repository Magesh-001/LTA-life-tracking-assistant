import React, { useState } from 'react';
import {
  Dumbbell,
  Plus,
  Flame,
  Activity,
  Calendar,
  Trash2,
} from 'lucide-react';
import { useTracking } from '../context/TrackingContext';
import { getTodayDateString } from '../lib/dateUtils';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { InputField } from '../components/ui/InputField';
import { SelectField } from '../components/ui/SelectField';

export const FitnessView: React.FC = () => {
  const { state, metrics, addFitnessActivity, deleteFitnessActivity } = useTracking();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activityType, setActivityType] = useState<any>('workout');
  const [duration, setDuration] = useState<number>(45);
  const [calories, setCalories] = useState<number>(300);
  const [distance, setDistance] = useState<number>(0);
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState(getTodayDateString());

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addFitnessActivity({
      activityType,
      durationMinutes: Number(duration) || 30,
      caloriesBurned: Number(calories) || 0,
      distanceKm: Number(distance) || undefined,
      notes: notes.trim() || undefined,
      activityDate: date || getTodayDateString(),
    });
    setNotes('');
    setIsModalOpen(false);
  };

  const totalDistance = state.fitnessActivities
    .reduce((sum, f) => sum + (f.distanceKm || 0), 0)
    .toFixed(1);

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-brand-primary" />
            <h1 className="font-display text-2xl font-normal text-brand-text">
              Fitness Tracker
            </h1>
          </div>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            Log workouts, distance, and calories burned with zero-start counters.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => setIsModalOpen(true)}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Log Activity
        </Button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card variant="surface" padding="md">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
            Total Activities
          </span>
          <div className="mt-2 font-mono text-3xl font-bold text-brand-text">
            {metrics.fitnessSessionsTotal}
          </div>
          <p className="text-xs text-brand-text-secondary mt-1">Sessions recorded</p>
        </Card>

        <Card variant="surface" padding="md">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
            Calories Burned
          </span>
          <div className="mt-2 font-mono text-3xl font-bold text-rose-500">
            {metrics.fitnessCaloriesTotal} kcal
          </div>
          <p className="text-xs text-brand-text-secondary mt-1">Sum of logged workouts</p>
        </Card>

        <Card variant="surface" padding="md">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
            Total Distance
          </span>
          <div className="mt-2 font-mono text-3xl font-bold text-brand-primary">
            {totalDistance} km
          </div>
          <p className="text-xs text-brand-text-secondary mt-1">Runs, rides, walks</p>
        </Card>
      </div>

      {/* Activities List */}
      <div className="p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-normal text-brand-text">
            Activity Log ({state.fitnessActivities.length})
          </h3>
          <Badge variant="neutral" size="sm">
            Real Records
          </Badge>
        </div>

        {state.fitnessActivities.length === 0 ? (
          <div className="py-12 text-center text-xs text-brand-text-secondary">
            <Activity className="w-8 h-8 text-brand-text-secondary/50 mx-auto mb-2" />
            <p>No fitness sessions recorded yet.</p>
            <p className="mt-1 text-[11px] text-brand-text-secondary/70">
              Log your runs, gym sessions, yoga, or walks to watch your stamina grow.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsModalOpen(true)}
              className="mt-3"
            >
              Log First Workout
            </Button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {state.fitnessActivities.slice().reverse().map((f) => (
              <div
                key={f.id}
                className="flex items-center justify-between p-3.5 rounded-xl bg-brand-surface border border-light-outline-variant text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-brand-text capitalize">
                      {f.activityType}
                    </span>
                    <Badge variant="lavender" size="sm">
                      {f.durationMinutes} mins
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 text-brand-text-secondary text-[11px]">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-brand-secondary" />
                      {f.activityDate}
                    </span>
                    {f.distanceKm ? <span>• {f.distanceKm} km</span> : null}
                    {f.notes && <span>• {f.notes}</span>}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-bold text-rose-500">
                    {f.caloriesBurned} kcal
                  </span>
                  <button
                    onClick={() => deleteFitnessActivity(f.id)}
                    className="p-1 rounded text-brand-text-secondary hover:text-error"
                    title="Delete Activity"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Log Fitness Activity"
        subtitle="Keep your physical health momentum moving forward."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <SelectField
            label="Activity Type *"
            value={activityType}
            onChange={(e) => setActivityType(e.target.value)}
            options={[
              { value: 'workout', label: 'Weightlifting / Gym' },
              { value: 'run', label: 'Running / Jogging' },
              { value: 'cycling', label: 'Cycling' },
              { value: 'yoga', label: 'Yoga & Mobility' },
              { value: 'swim', label: 'Swimming' },
              { value: 'walk', label: 'Walking' },
              { value: 'other', label: 'Other Activity' },
            ]}
          />
          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Duration (minutes) *"
              type="number"
              min="1"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
            />
            <InputField
              label="Calories Burned (kcal)"
              type="number"
              min="0"
              value={calories}
              onChange={(e) => setCalories(Number(e.target.value))}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Distance (km, optional)"
              type="number"
              step="0.1"
              min="0"
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
            />
            <InputField
              label="Activity Date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <InputField
            label="Notes (optional)"
            placeholder="e.g. Leg day PR, 5k morning tempo"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Activity
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
