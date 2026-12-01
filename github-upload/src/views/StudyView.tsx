import React, { useState } from 'react';
import {
  GraduationCap,
  Plus,
  Clock,
  BookOpen,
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

export const StudyView: React.FC = () => {
  const { state, metrics, addStudySession, deleteStudySession } = useTracking();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [duration, setDuration] = useState<number>(45);
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState(getTodayDateString());

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;
    addStudySession({
      subject: subject.trim(),
      topic: topic.trim() || undefined,
      durationMinutes: Number(duration) || 30,
      notes: notes.trim() || undefined,
      sessionDate: date || getTodayDateString(),
    });
    setSubject('');
    setTopic('');
    setNotes('');
    setIsModalOpen(false);
  };

  // Group by subject
  const subjectMap = state.studySessions.reduce((acc, s) => {
    acc[s.subject] = (acc[s.subject] || 0) + s.durationMinutes;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-brand-primary" />
            <h1 className="font-display text-2xl font-normal text-brand-text">
              Study & Learning Tracker
            </h1>
          </div>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            Log study sessions, track subjects, and monitor learning hours.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => setIsModalOpen(true)}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Log Study Session
        </Button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card variant="surface" padding="md">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
            Total Study Time
          </span>
          <div className="mt-2 font-mono text-3xl font-bold text-brand-text">
            {metrics.studyHoursTotal}h
          </div>
          <p className="text-xs text-brand-text-secondary mt-1">
            {state.studySessions.length} total logged sessions
          </p>
        </Card>

        <Card variant="surface" padding="md">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
            This Week
          </span>
          <div className="mt-2 font-mono text-3xl font-bold text-brand-primary">
            {metrics.studyHoursThisWeek}h
          </div>
          <p className="text-xs text-brand-text-secondary mt-1">Current calendar week</p>
        </Card>

        <Card variant="surface" padding="md">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
            Subjects Explored
          </span>
          <div className="mt-2 font-mono text-3xl font-bold text-brand-text">
            {Object.keys(subjectMap).length}
          </div>
          <p className="text-xs text-brand-text-secondary mt-1">Distinct learning topics</p>
        </Card>
      </div>

      {/* History List */}
      <div className="p-6 rounded-2xl bg-white border border-light-outline-variant shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-normal text-brand-text">
            Recorded Study Sessions ({state.studySessions.length})
          </h3>
          <Badge variant="neutral" size="sm">
            Zero-Start
          </Badge>
        </div>

        {state.studySessions.length === 0 ? (
          <div className="py-12 text-center text-xs text-brand-text-secondary">
            <BookOpen className="w-8 h-8 text-brand-text-secondary/50 mx-auto mb-2" />
            <p>No study sessions recorded yet.</p>
            <p className="mt-1 text-[11px] text-brand-text-secondary/70">
              Log your daily reading, course sessions, or research time to see your hours grow.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsModalOpen(true)}
              className="mt-3"
            >
              Log First Session
            </Button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {state.studySessions.slice().reverse().map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between p-3.5 rounded-xl bg-brand-surface border border-light-outline-variant text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-brand-text">{s.subject}</span>
                    {s.topic && <Badge variant="lavender" size="sm">{s.topic}</Badge>}
                  </div>
                  <div className="flex items-center gap-3 text-brand-text-secondary text-[11px]">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-brand-secondary" />
                      {s.sessionDate}
                    </span>
                    {s.notes && <span>• {s.notes}</span>}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-bold text-brand-primary">
                    {s.durationMinutes} mins
                  </span>
                  <button
                    onClick={() => deleteStudySession(s.id)}
                    className="p-1 rounded text-brand-text-secondary hover:text-error"
                    title="Delete Session"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* LOG STUDY MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Log Study Session"
        subtitle="Record your learning hours and key takeaways."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <InputField
            label="Subject *"
            placeholder="e.g. Distributed Systems, Japanese, Machine Learning"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            autoFocus
          />
          <InputField
            label="Topic / Chapter"
            placeholder="e.g. Raft Consensus Protocol"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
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
              label="Session Date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
              Session Notes
            </label>
            <textarea
              rows={3}
              placeholder="Key concepts reviewed, pages read, or references..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3 rounded-lg bg-white border border-light-outline-variant text-sm text-brand-text placeholder:text-brand-text-secondary/60 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 focus:outline-none transition-all resize-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Session
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
