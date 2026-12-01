import React, { useState } from 'react';
import {
  BookOpen,
  StickyNote,
  Plus,
  Smile,
  Meh,
  Frown,
  Pin,
  Trash2,
  Calendar,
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

export const JournalNotesView: React.FC = () => {
  const {
    state,
    addJournalEntry,
    deleteJournalEntry,
    addNote,
    updateNote,
    deleteNote,
  } = useTracking();

  const [activeTab, setActiveTab] = useState<'journal' | 'notes'>('journal');

  // Journal Modal
  const [isJournalModalOpen, setIsJournalModalOpen] = useState(false);
  const [jTitle, setJTitle] = useState('');
  const [jContent, setJContent] = useState('');
  const [jMood, setJMood] = useState<'great' | 'good' | 'neutral' | 'low' | 'rough'>('good');
  const [jDate, setJDate] = useState(getTodayDateString());

  // Note Modal
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [nTitle, setNTitle] = useState('');
  const [nContent, setNContent] = useState('');
  const [nCategory, setNCategory] = useState('Ideas');

  const handleSaveJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jContent.trim()) return;
    addJournalEntry({
      title: jTitle.trim() || 'Daily Reflection',
      content: jContent.trim(),
      mood: jMood,
      tags: [],
      entryDate: jDate || getTodayDateString(),
    });
    setJTitle('');
    setJContent('');
    setIsJournalModalOpen(false);
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nTitle.trim() && !nContent.trim()) return;
    addNote({
      title: nTitle.trim() || 'Untitled Note',
      content: nContent.trim(),
      category: nCategory,
      isPinned: false,
      isArchived: false,
    });
    setNTitle('');
    setNContent('');
    setIsNoteModalOpen(false);
  };

  const getMoodBadge = (mood: string) => {
    switch (mood) {
      case 'great':
        return <Badge variant="success" size="sm">Great</Badge>;
      case 'good':
        return <Badge variant="primary" size="sm">Good</Badge>;
      case 'neutral':
        return <Badge variant="neutral" size="sm">Neutral</Badge>;
      case 'low':
      case 'rough':
        return <Badge variant="warning" size="sm">{mood}</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            {activeTab === 'journal' ? (
              <BookOpen className="w-5 h-5 text-brand-primary" />
            ) : (
              <StickyNote className="w-5 h-5 text-brand-primary" />
            )}
            <h1 className="font-display text-2xl font-normal text-brand-text">
              Journal & Notes
            </h1>
          </div>
          <p className="text-xs text-brand-text-secondary mt-0.5">
            Capture daily mindset reflections and organize evergreen notes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === 'journal' ? (
            <Button
              variant="primary"
              size="md"
              onClick={() => setIsJournalModalOpen(true)}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              New Reflection
            </Button>
          ) : (
            <Button
              variant="primary"
              size="md"
              onClick={() => setIsNoteModalOpen(true)}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              New Note
            </Button>
          )}
        </div>
      </div>

      {/* Switcher Tab */}
      <div className="flex items-center gap-2 border border-light-outline-variant bg-white p-1 rounded-xl shadow-2xs w-fit">
        <button
          onClick={() => setActiveTab('journal')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'journal'
              ? 'bg-light-primary-container text-light-on-primary-container shadow-2xs'
              : 'text-brand-text-secondary hover:text-brand-text'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Journal Reflections ({state.journalEntries.length})
        </button>
        <button
          onClick={() => setActiveTab('notes')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'notes'
              ? 'bg-light-primary-container text-light-on-primary-container shadow-2xs'
              : 'text-brand-text-secondary hover:text-brand-text'
          }`}
        >
          <StickyNote className="w-4 h-4" />
          Quick Notes ({state.notes.length})
        </button>
      </div>

      {/* TAB 1: JOURNAL */}
      {activeTab === 'journal' && (
        <div className="space-y-4">
          {state.journalEntries.length === 0 ? (
            <Card variant="surface" className="text-center py-16">
              <BookOpen className="w-10 h-10 text-brand-text-secondary/50 mx-auto mb-2" />
              <h3 className="font-display text-lg text-brand-text">No journal entries yet</h3>
              <p className="text-xs text-brand-text-secondary mt-1 max-w-sm mx-auto">
                Take a minute to reflect on today's wins, mindset, and challenges.
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsJournalModalOpen(true)}
                className="mt-4"
              >
                Write First Reflection
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {state.journalEntries.slice().reverse().map((entry) => (
                <div
                  key={entry.id}
                  className="p-5 rounded-2xl bg-white border border-light-outline-variant shadow-xs flex flex-col justify-between space-y-3 hover:border-brand-primary/50 transition-all"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getMoodBadge(entry.mood)}
                        <span className="text-xs text-brand-text-secondary flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-brand-secondary" />
                          {entry.entryDate}
                        </span>
                      </div>
                      <button
                        onClick={() => deleteJournalEntry(entry.id)}
                        className="p-1 rounded text-brand-text-secondary hover:text-error"
                        title="Delete Entry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h3 className="font-display text-lg font-normal text-brand-text">
                      {entry.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-text leading-relaxed whitespace-pre-wrap">
                      {entry.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: NOTES */}
      {activeTab === 'notes' && (
        <div className="space-y-4">
          {state.notes.length === 0 ? (
            <Card variant="surface" className="text-center py-16">
              <StickyNote className="w-10 h-10 text-brand-text-secondary/50 mx-auto mb-2" />
              <h3 className="font-display text-lg text-brand-text">No notes saved</h3>
              <p className="text-xs text-brand-text-secondary mt-1 max-w-sm mx-auto">
                Store ideas, checklists, and references in one clean workspace.
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsNoteModalOpen(true)}
                className="mt-4"
              >
                Create First Note
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {state.notes.map((note) => (
                <div
                  key={note.id}
                  className={`p-4 rounded-xl border transition-all flex flex-col justify-between space-y-3 ${
                    note.isPinned
                      ? 'bg-light-primary-container/20 border-brand-primary/40 shadow-xs'
                      : 'bg-white border-light-outline-variant hover:border-brand-primary/40'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="neutral" size="sm">
                        {note.category}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateNote(note.id, { isPinned: !note.isPinned })}
                          className={`p-1 rounded transition-colors ${
                            note.isPinned
                              ? 'text-brand-primary'
                              : 'text-brand-text-secondary hover:text-brand-text'
                          }`}
                          title="Pin Note"
                        >
                          <Pin className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteNote(note.id)}
                          className="p-1 rounded text-brand-text-secondary hover:text-error"
                          title="Delete Note"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <h4 className="font-display text-base font-normal text-brand-text">
                      {note.title}
                    </h4>
                    <p className="text-xs text-brand-text-secondary leading-relaxed whitespace-pre-wrap">
                      {note.content}
                    </p>
                  </div>

                  <span className="text-[10px] text-brand-text-secondary/60">
                    Updated {new Date(note.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* JOURNAL MODAL */}
      <Modal
        isOpen={isJournalModalOpen}
        onClose={() => setIsJournalModalOpen(false)}
        title="New Journal Reflection"
        subtitle="Write down your thoughts, wins, and reflections."
      >
        <form onSubmit={handleSaveJournal} className="space-y-4">
          <InputField
            label="Title"
            placeholder="e.g. Breakthrough in architecture design"
            value={jTitle}
            onChange={(e) => setJTitle(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-4">
            <SelectField
              label="Mood State"
              value={jMood}
              onChange={(e) => setJMood(e.target.value as any)}
              options={[
                { value: 'great', label: 'Great 🚀' },
                { value: 'good', label: 'Good ✨' },
                { value: 'neutral', label: 'Neutral 🌿' },
                { value: 'low', label: 'Low / Tired 🌧️' },
                { value: 'rough', label: 'Challenging ⚡' },
              ]}
            />
            <InputField
              label="Date"
              type="date"
              value={jDate}
              onChange={(e) => setJDate(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
              Reflection Content *
            </label>
            <textarea
              rows={5}
              placeholder="What went well today? What did you learn? What will you improve tomorrow?"
              value={jContent}
              onChange={(e) => setJContent(e.target.value)}
              className="w-full p-3 rounded-lg bg-white border border-light-outline-variant text-sm text-brand-text placeholder:text-brand-text-secondary/60 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 focus:outline-none transition-all resize-none"
              autoFocus
            />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsJournalModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Entry
            </Button>
          </div>
        </form>
      </Modal>

      {/* NOTE MODAL */}
      <Modal
        isOpen={isNoteModalOpen}
        onClose={() => setIsNoteModalOpen(false)}
        title="Create Note"
        subtitle="Quickly jot down an idea, snippet, or checklist."
      >
        <form onSubmit={handleSaveNote} className="space-y-4">
          <InputField
            label="Note Title"
            placeholder="e.g. Next Architecture Sprint Ideas"
            value={nTitle}
            onChange={(e) => setNTitle(e.target.value)}
            autoFocus
          />
          <SelectField
            label="Category"
            value={nCategory}
            onChange={(e) => setNCategory(e.target.value)}
            options={[
              { value: 'Ideas', label: 'Ideas' },
              { value: 'Tech', label: 'Tech & Architecture' },
              { value: 'Personal', label: 'Personal' },
              { value: 'Work', label: 'Work & Projects' },
            ]}
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-brand-text-secondary">
              Note Content
            </label>
            <textarea
              rows={4}
              placeholder="Type your notes..."
              value={nContent}
              onChange={(e) => setNContent(e.target.value)}
              className="w-full p-3 rounded-lg bg-white border border-light-outline-variant text-sm text-brand-text placeholder:text-brand-text-secondary/60 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 focus:outline-none transition-all resize-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsNoteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Note
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
