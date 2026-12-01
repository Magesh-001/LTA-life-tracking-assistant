import React, { useState } from 'react';
import {
  Moon,
  Utensils,
  Plus,
  Droplets,
  Calendar,
  Trash2,
  Sparkles,
} from 'lucide-react';
import { useTracking } from '../context/TrackingContext';
import { getTodayDateString } from '../lib/dateUtils';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { InputField } from '../components/ui/InputField';
import { SelectField } from '../components/ui/SelectField';

export const SleepNutritionView: React.FC = () => {
  const {
    state,
    metrics,
    addSleepLog,
    deleteSleepLog,
    addNutritionLog,
    deleteNutritionLog,
  } = useTracking();

  const [activeTab, setActiveTab] = useState<'sleep' | 'nutrition'>('sleep');

  // Sleep Modal
  const [isSleepModalOpen, setIsSleepModalOpen] = useState(false);
  const [bedtime, setBedtime] = useState('23:00');
  const [wakeTime, setWakeTime] = useState('07:00');
  const [sleepQuality, setSleepQuality] = useState<number>(8);
  const [sleepNotes, setSleepNotes] = useState('');
  const [sleepDate, setSleepDate] = useState(getTodayDateString());

  // Nutrition Modal
  const [isNutritionModalOpen, setIsNutritionModalOpen] = useState(false);
  const [mealType, setMealType] = useState<any>('lunch');
  const [foodItems, setFoodItems] = useState('');
  const [calories, setCalories] = useState<number>(500);
  const [waterMl, setWaterMl] = useState<number>(500);
  const [nutritionDate, setNutritionDate] = useState(getTodayDateString());

  const handleSaveSleep = (e: React.FormEvent) => {
    e.preventDefault();
    // compute duration from bedtime & wakeTime
    const [bH, bM] = bedtime.split(':').map(Number);
    const [wH, wM] = wakeTime.split(':').map(Number);
    let dur = (wH + wM / 60) - (bH + bM / 60);
    if (dur < 0) dur += 24; // overnight

    addSleepLog({
      sleepDate,
      bedtime,
      wakeTime,
      durationHours: Number(dur.toFixed(1)) || 8,
      qualityScore: Number(sleepQuality) || 8,
      notes: sleepNotes.trim() || undefined,
    });
    setSleepNotes('');
    setIsSleepModalOpen(false);
  };

  const handleSaveNutrition = (e: React.FormEvent) => {
    e.preventDefault();
    if (!foodItems.trim() && mealType !== 'water') return;
    addNutritionLog({
      logDate: nutritionDate,
      mealType,
      foodItems: foodItems.trim() || (mealType === 'water' ? 'Hydration' : 'Meal'),
      calories: Number(calories) || 0,
      waterMl: Number(waterMl) || 0,
    });
    setFoodItems('');
    setIsNutritionModalOpen(false);
  };

  const todayStr = getTodayDateString();
  const todayCalories = state.nutritionLogs
    .filter((n) => n.logDate === todayStr)
    .reduce((sum, n) => sum + n.calories, 0);
  const todayWater = state.nutritionLogs
    .filter((n) => n.logDate === todayStr)
    .reduce((sum, n) => sum + n.waterMl, 0);

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            {activeTab === 'sleep' ? (
              <Moon className="w-5 h-5 text-brand-primary" />
            ) : (
              <Utensils className="w-5 h-5 text-brand-primary" />
            )}
            <h1 className="font-display text-2xl font-normal text-brand-text">
              Sleep & Nutrition Tracker
            </h1>
          </div>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            Optimize rest, recovery, dietary intake, and daily hydration.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === 'sleep' ? (
            <Button
              variant="primary"
              size="md"
              onClick={() => setIsSleepModalOpen(true)}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Log Sleep
            </Button>
          ) : (
            <Button
              variant="primary"
              size="md"
              onClick={() => setIsNutritionModalOpen(true)}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Log Meal / Water
            </Button>
          )}
        </div>
      </div>

      {/* Switcher Tab */}
      <div className="flex items-center gap-2 border border-light-outline-variant bg-white p-1 rounded-xl shadow-2xs w-fit">
        <button
          onClick={() => setActiveTab('sleep')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'sleep'
              ? 'bg-light-primary-container text-light-on-primary-container shadow-2xs'
              : 'text-brand-text-secondary hover:text-brand-text'
          }`}
        >
          <Moon className="w-4 h-4" />
          Sleep Tracker ({state.sleepLogs.length})
        </button>
        <button
          onClick={() => setActiveTab('nutrition')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'nutrition'
              ? 'bg-light-primary-container text-light-on-primary-container shadow-2xs'
              : 'text-brand-text-secondary hover:text-brand-text'
          }`}
        >
          <Utensils className="w-4 h-4" />
          Nutrition & Water ({state.nutritionLogs.length})
        </button>
      </div>

      {/* TAB 1: SLEEP */}
      {activeTab === 'sleep' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card variant="surface" padding="md">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
                Average Sleep Duration
              </span>
              <div className="mt-2 font-mono text-3xl font-bold text-brand-primary">
                {metrics.sleepAverageHours}h
              </div>
              <p className="text-xs text-brand-text-secondary mt-1">
                Calculated across {state.sleepLogs.length} logged nights
              </p>
            </Card>

            <Card variant="surface" padding="md">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
                Recorded Nights
              </span>
              <div className="mt-2 font-mono text-3xl font-bold text-brand-text">
                {state.sleepLogs.length}
              </div>
              <p className="text-xs text-brand-text-secondary mt-1">Honest zero-start history</p>
            </Card>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs space-y-4">
            <h3 className="font-display text-lg font-normal text-brand-text">
              Nightly Sleep Records
            </h3>

            {state.sleepLogs.length === 0 ? (
              <div className="py-12 text-center text-xs text-brand-text-secondary">
                <Moon className="w-8 h-8 text-brand-text-secondary/50 mx-auto mb-2" />
                <p>No sleep logs recorded yet.</p>
                <p className="mt-1 text-[11px] text-brand-text-secondary/70">
                  Log your sleep and wake times to start tracking quality and recovery patterns.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsSleepModalOpen(true)}
                  className="mt-3"
                >
                  Log Last Night's Sleep
                </Button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {state.sleepLogs.slice().reverse().map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-brand-surface border border-light-outline-variant text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-brand-text">
                          {s.bedtime} → {s.wakeTime}
                        </span>
                        <Badge variant="primary" size="sm">
                          {s.durationHours} hrs
                        </Badge>
                        <Badge variant="neutral" size="sm">
                          Quality: {s.qualityScore}/10
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-brand-text-secondary text-[11px] mt-1">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-brand-secondary" />
                          {s.sleepDate}
                        </span>
                        {s.notes && <span>• {s.notes}</span>}
                      </div>
                    </div>

                    <button
                      onClick={() => deleteSleepLog(s.id)}
                      className="p-1 rounded text-brand-text-secondary hover:text-error"
                      title="Delete Log"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: NUTRITION */}
      {activeTab === 'nutrition' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card variant="surface" padding="md">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
                Today's Calories
              </span>
              <div className="mt-2 font-mono text-3xl font-bold text-brand-text">
                {todayCalories} kcal
              </div>
              <p className="text-xs text-brand-text-secondary mt-1">Logged meals for today</p>
            </Card>

            <Card variant="surface" padding="md">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
                Today's Water Intake
              </span>
              <div className="mt-2 font-mono text-3xl font-bold text-sky-500">
                {todayWater} ml
              </div>
              <p className="text-xs text-brand-text-secondary mt-1">Daily hydration tracking</p>
            </Card>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs space-y-4">
            <h3 className="font-display text-lg font-normal text-brand-text">
              Nutrition Logs ({state.nutritionLogs.length})
            </h3>

            {state.nutritionLogs.length === 0 ? (
              <div className="py-12 text-center text-xs text-brand-text-secondary">
                <Utensils className="w-8 h-8 text-brand-text-secondary/50 mx-auto mb-2" />
                <p>No meals or water logged yet.</p>
                <p className="mt-1 text-[11px] text-brand-text-secondary/70">
                  Track breakfast, lunch, dinner, snacks, and water glasses effortlessly.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsNutritionModalOpen(true)}
                  className="mt-3"
                >
                  Log Meal / Water
                </Button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {state.nutritionLogs.slice().reverse().map((n) => (
                  <div
                    key={n.id}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-brand-surface border border-light-outline-variant text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="lavender" size="sm" className="capitalize">
                          {n.mealType}
                        </Badge>
                        <span className="font-semibold text-brand-text">{n.foodItems}</span>
                      </div>
                      <div className="flex items-center gap-3 text-brand-text-secondary text-[11px] mt-1">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-brand-secondary" />
                          {n.logDate}
                        </span>
                        {n.calories > 0 && <span>• {n.calories} kcal</span>}
                        {n.waterMl > 0 && <span>• {n.waterMl} ml water</span>}
                      </div>
                    </div>

                    <button
                      onClick={() => deleteNutritionLog(n.id)}
                      className="p-1 rounded text-brand-text-secondary hover:text-error"
                      title="Delete Entry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SLEEP MODAL */}
      <Modal
        isOpen={isSleepModalOpen}
        onClose={() => setIsSleepModalOpen(false)}
        title="Log Sleep Session"
        subtitle="Track bedtime, wake time, and sleep quality."
      >
        <form onSubmit={handleSaveSleep} className="space-y-4">
          <InputField
            label="Date"
            type="date"
            value={sleepDate}
            onChange={(e) => setSleepDate(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Bedtime *"
              type="time"
              value={bedtime}
              onChange={(e) => setBedtime(e.target.value)}
            />
            <InputField
              label="Wake Time *"
              type="time"
              value={wakeTime}
              onChange={(e) => setWakeTime(e.target.value)}
            />
          </div>
          <InputField
            label="Quality Score (1 - 10) *"
            type="number"
            min="1"
            max="10"
            value={sleepQuality}
            onChange={(e) => setSleepQuality(Number(e.target.value))}
          />
          <InputField
            label="Notes (optional)"
            placeholder="e.g. Woke up refreshed, no screens before bed"
            value={sleepNotes}
            onChange={(e) => setSleepNotes(e.target.value)}
          />
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsSleepModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Sleep Log
            </Button>
          </div>
        </form>
      </Modal>

      {/* NUTRITION MODAL */}
      <Modal
        isOpen={isNutritionModalOpen}
        onClose={() => setIsNutritionModalOpen(false)}
        title="Log Meal or Hydration"
        subtitle="Keep track of food fuel and daily water intake."
      >
        <form onSubmit={handleSaveNutrition} className="space-y-4">
          <SelectField
            label="Type *"
            value={mealType}
            onChange={(e) => setMealType(e.target.value)}
            options={[
              { value: 'breakfast', label: 'Breakfast' },
              { value: 'lunch', label: 'Lunch' },
              { value: 'dinner', label: 'Dinner' },
              { value: 'snack', label: 'Snack' },
              { value: 'water', label: 'Water / Hydration Only' },
            ]}
          />
          {mealType !== 'water' && (
            <InputField
              label="Food Items *"
              placeholder="e.g. Oatmeal with berries & almonds"
              value={foodItems}
              onChange={(e) => setFoodItems(e.target.value)}
              autoFocus
            />
          )}
          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Calories (kcal)"
              type="number"
              min="0"
              value={calories}
              onChange={(e) => setCalories(Number(e.target.value))}
            />
            <InputField
              label="Water (ml)"
              type="number"
              min="0"
              value={waterMl}
              onChange={(e) => setWaterMl(Number(e.target.value))}
            />
          </div>
          <InputField
            label="Date"
            type="date"
            value={nutritionDate}
            onChange={(e) => setNutritionDate(e.target.value)}
          />
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsNutritionModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Log
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
