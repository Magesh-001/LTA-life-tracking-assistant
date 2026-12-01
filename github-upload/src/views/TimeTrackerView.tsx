import React, { useState, useEffect, useRef } from 'react';
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Clock,
  Briefcase,
  Trash2,
  Calendar,
} from 'lucide-react';
import { useTracking } from '../context/TrackingContext';
import { formatFriendlyDate } from '../lib/dateUtils';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { InputField } from '../components/ui/InputField';

export const TimeTrackerView: React.FC = () => {
  const { state, addTimeEntry, deleteTimeEntry } = useTracking();

  // Stopwatch state
  const [isRunning, setIsRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [projectName, setProjectName] = useState('Deep Work');
  const [taskTitle, setTaskTitle] = useState('');
  const [startTime, setStartTime] = useState<string | null>(null);

  const timerRef = useRef<any>(null);

  useEffect(() => {
    if (isRunning) {
      if (!startTime) setStartTime(new Date().toISOString());
      timerRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning, startTime]);

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
    setStartTime(null);
  };

  const handleSaveSession = () => {
    if (seconds < 5) return; // avoid saving micro-clicks
    addTimeEntry({
      projectName: projectName.trim() || 'General',
      taskTitle: taskTitle.trim() || 'Focus Session',
      category: 'Focus',
      startTime: startTime || new Date().toISOString(),
      endTime: new Date().toISOString(),
      durationSeconds: seconds,
      isBillable: false,
    });
    handleReset();
    setTaskTitle('');
  };

  const formatTime = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const totalLoggedSeconds = state.timeEntries.reduce((sum, e) => sum + e.durationSeconds, 0);
  const totalLoggedHours = (totalLoggedSeconds / 3600).toFixed(1);

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <Timer className="w-5 h-5 text-brand-primary" />
            <h1 className="font-display text-2xl font-normal text-brand-text">
              Time Tracker
            </h1>
          </div>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            Real-time focus stopwatch and time logging. (Total Logged: {totalLoggedHours}h)
          </p>
        </div>
      </div>

      {/* Main Stopwatch Console */}
      <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-b from-brand-surface via-white to-light-primary-container/20 border border-light-outline-variant shadow-sm text-center max-w-2xl mx-auto space-y-6">
        <div className="space-y-2">
          <Badge variant="primary" size="md">
            {isRunning ? 'Session Active' : 'Ready to Focus'}
          </Badge>
          <div className="font-mono text-5xl sm:text-7xl font-bold tracking-tight text-brand-text tabular-nums">
            {formatTime(seconds)}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto text-left">
          <InputField
            label="Project"
            placeholder="Project name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
          />
          <InputField
            label="Task / Focus Description"
            placeholder="e.g. Design System coding"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <Button
            size="lg"
            variant={isRunning ? 'secondary' : 'primary'}
            onClick={handleStartPause}
            leftIcon={isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            className="w-36"
          >
            {isRunning ? 'Pause' : 'Start Focus'}
          </Button>

          {seconds > 0 && (
            <>
              <Button
                size="lg"
                variant="outline"
                onClick={handleSaveSession}
                className="border-brand-primary text-brand-primary hover:bg-light-primary-container"
              >
                Log Session
              </Button>
              <Button size="lg" variant="ghost" onClick={handleReset} title="Reset Timer">
                <RotateCcw className="w-5 h-5 text-brand-text-secondary" />
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Logged History List */}
      <div className="p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-normal text-brand-text">
            Recorded Time Sessions ({state.timeEntries.length})
          </h3>
          <Badge variant="neutral" size="sm">
            {totalLoggedHours} total hours
          </Badge>
        </div>

        {state.timeEntries.length === 0 ? (
          <div className="py-12 text-center text-xs text-brand-text-secondary">
            <Clock className="w-8 h-8 text-brand-text-secondary/50 mx-auto mb-2" />
            <p>No time sessions logged yet.</p>
            <p className="mt-1 text-[11px] text-brand-text-secondary/70">
              Start the focus timer above or finish a focus block to preserve your session logs.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {state.timeEntries.slice().reverse().map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between p-3.5 rounded-xl bg-brand-surface border border-light-outline-variant text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-brand-text">{entry.projectName}</span>
                    <Badge variant="lavender" size="sm">
                      {entry.taskTitle || 'Focus'}
                    </Badge>
                  </div>
                  <span className="text-[11px] text-brand-text-secondary">
                    {new Date(entry.createdAt).toLocaleDateString()} at{' '}
                    {new Date(entry.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-bold text-brand-primary">
                    {formatTime(entry.durationSeconds)}
                  </span>
                  <button
                    onClick={() => deleteTimeEntry(entry.id)}
                    className="p-1 rounded text-brand-text-secondary hover:text-error"
                    title="Delete Entry"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
